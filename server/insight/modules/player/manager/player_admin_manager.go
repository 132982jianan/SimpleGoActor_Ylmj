package manager

import (
	"fmt"
	"strconv"
	"strings"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/insight/modules/auth"
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/player/model"
)

/*
Insight 麻将玩家查档与房卡/金币发放管理器（替代原版 dealer_api，在线经 GameRpc 实时到账推包）
*/
type PlayerAdminManager struct {
	authService *auth.AuthService `inject:""` //记录房卡/金币发放关键操作审计日志
}

/*
功能: HandleSearchPlayers 按玩家 ID、账号名或昵称检索麻将玩家档案并查询 Center 在线位置
*/
func (playerAdminManager *PlayerAdminManager) HandleSearchPlayers(rawKeyword string) ([]model.PlayerSummaryItem, error) {
	if mongo.Db.DbPlayer == nil {
		return nil, httputil.ServiceUnavailable("player db unavailable")
	}
	keyword := strings.TrimSpace(rawKeyword)
	schema := mongo.Schema[db.DbPlayer]()

	var docs []*db.DbPlayer
	var err error
	if keyword == "" {
		docs, err = mongo.Db.DbPlayer.FindMany(mongo.All[db.DbPlayer](), mongo.SortBy(mongo.Desc(schema, &schema.UpdatedAt)), 50)
	} else if parsedID, parseErr := strconv.ParseInt(keyword, 10, 64); parseErr == nil && parsedID > 0 {
		if singleDoc, findErr := mongo.Db.DbPlayer.FindOne(parsedID); findErr == nil && singleDoc != nil {
			docs = []*db.DbPlayer{singleDoc}
		}
	} else {
		docs, err = mongo.Db.DbPlayer.FindMany(
			mongo.Or(
				mongo.Eq(schema, &schema.AccountKey, keyword),
				mongo.Eq(schema, &schema.LoginName, keyword),
				mongo.Eq(schema, &schema.Nickname, keyword),
			),
			mongo.SortBy(mongo.Desc(schema, &schema.UpdatedAt)),
			50,
		)
	}
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}

	results := make([]model.PlayerSummaryItem, 0, len(docs))
	for _, doc := range docs {
		item := model.PlayerSummaryItem{
			PlayerID:      doc.PlayerID,
			AccountKey:    doc.AccountKey,
			LoginType:     doc.LoginType,
			LoginName:     doc.LoginName,
			Nickname:      doc.Nickname,
			Sex:           doc.Sex,
			Coins:         doc.Coins,
			Gems:          doc.Gems,
			CurrentRoomID: doc.CurrentRoomID,
			ClientIP:      doc.ClientIP,
			UpdatedAt:     doc.UpdatedAt,
		}
		if rpc.HasDefaultCluster() {
			if onlineAns, qErr := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryOnlinePlayer, &rpcpb.CenterQueryOnlineAsk{
				PlayerId: doc.PlayerID,
			}); qErr == nil && onlineAns != nil && onlineAns.GetOnline() {
				item.Online = true
				item.GameNodeID = onlineAns.GetGameNodeId()
				if liveAns, lErr := rpc.CallGame(onlineAns.GetGameNodeId(), rpcpb.GameRpcServiceClient.GmGetPlayerSummary, &rpcpb.GameGmGetPlayerSummaryAsk{
					PlayerId: doc.PlayerID,
				}); lErr == nil && liveAns != nil && liveAns.GetOk() {
					item.Coins = liveAns.GetCoins()
					item.Gems = liveAns.GetGems()
					item.CurrentRoomID = liveAns.GetCurrentRoomId()
					item.UpdatedAt = liveAns.GetUpdatedAt()
				}
			}
		}
		results = append(results, item)
	}
	return results, nil
}

/*
功能: HandleModifyCurrency 给指定玩家增减房卡/金币（在线经 PlayerActor 串行入账并推包，离线直接落盘）
*/
func (playerAdminManager *PlayerAdminManager) HandleModifyCurrency(
	principal *httputil.AdminPrincipal,
	remoteIP string,
	req *model.PlayerModifyCurrencyRequest,
) (map[string]any, error) {
	if req == nil || req.PlayerID <= 0 {
		return nil, httputil.BadRequest("playerId 必须为正整数")
	}
	if req.GemsDelta == 0 && req.CoinsDelta == 0 {
		return nil, httputil.BadRequest("gemsDelta 与 coinsDelta 不能同时为 0")
	}
	reason := strings.TrimSpace(req.Reason)
	if reason == "" {
		reason = "管理员后台调整"
	}

	// 1. 优先查询玩家是否在线：若在线则路由至对应 Game 节点 PlayerActor 串行入账并实时推送客户端
	if rpc.HasDefaultCluster() {
		if onlineAns, qErr := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryOnlinePlayer, &rpcpb.CenterQueryOnlineAsk{
			PlayerId: req.PlayerID,
		}); qErr == nil && onlineAns != nil && onlineAns.GetOnline() && onlineAns.GetGameNodeId() > 0 {
			rpcAns, rpcErr := rpc.CallGame(onlineAns.GetGameNodeId(), rpcpb.GameRpcServiceClient.ModifyPlayerCurrency, &rpcpb.GameModifyPlayerCurrencyAsk{
				PlayerId:   req.PlayerID,
				GemsDelta:  req.GemsDelta,
				CoinsDelta: req.CoinsDelta,
				Operator:   principal.Username,
				Reason:     reason,
			})
			if rpcErr != nil || rpcAns == nil || !rpcAns.GetOk() {
				msg := "在线入账失败"
				if rpcAns != nil && rpcAns.GetMessage() != "" {
					msg = rpcAns.GetMessage()
				}
				return nil, httputil.BadRequest(msg)
			}
			playerAdminManager.authService.RecordAuditLog(
				principal.Username, "player", "player.currency",
				fmt.Sprintf("player:%d", req.PlayerID),
				fmt.Sprintf("online gemsDelta=%d coinsDelta=%d newGems=%d newCoins=%d reason=%s", req.GemsDelta, req.CoinsDelta, rpcAns.GetNewGems(), rpcAns.GetNewCoins(), reason),
				true, "ok", remoteIP,
			)
			return map[string]any{
				"playerId": req.PlayerID,
				"online":   true,
				"newGems":  rpcAns.GetNewGems(),
				"newCoins": rpcAns.GetNewCoins(),
			}, nil
		}
	}

	// 2. 离线玩家直接原子校验并更新 MongoDB db_player
	if mongo.Db.DbPlayer == nil {
		return nil, httputil.ServiceUnavailable("player db unavailable")
	}
	doc, err := mongo.Db.DbPlayer.FindOne(req.PlayerID)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	if doc == nil {
		return nil, httputil.NotFound("未找到该玩家档案")
	}
	nextGems := doc.Gems + req.GemsDelta
	nextCoins := doc.Coins + req.CoinsDelta
	if nextGems < 0 || nextCoins < 0 {
		return nil, httputil.BadRequest("扣减后余额不能为负数")
	}
	doc.Gems = nextGems
	doc.Coins = nextCoins
	doc.UpdatedAt = clock.NowMillis()
	if err := mongo.Db.DbPlayer.Replace(doc.PlayerID, doc); err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}

	playerAdminManager.authService.RecordAuditLog(
		principal.Username, "player", "player.currency",
		fmt.Sprintf("player:%d", req.PlayerID),
		fmt.Sprintf("offline gemsDelta=%d coinsDelta=%d newGems=%d newCoins=%d reason=%s", req.GemsDelta, req.CoinsDelta, doc.Gems, doc.Coins, reason),
		true, "ok", remoteIP,
	)
	return map[string]any{
		"playerId": req.PlayerID,
		"online":   false,
		"newGems":  doc.Gems,
		"newCoins": doc.Coins,
	}, nil
}
