package manager

import (
	"log/slog"
	"time"

	"google.golang.org/protobuf/proto"

	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	dbplayer "simplegoactor/server/common/db/player"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/game/modules/network"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/player/model"
	"simplegoactor/server/game/modules/session"
)

/*
玩家领域管理器，在 PlayerActor 邮箱内串行管理主档加载、脏数据落盘、房卡变动、房间归属与客户端上行分发
*/
type PlayerManager struct {
	appConfig           *config.AppConfig            `inject:""` //读取本 Game 节点槽位 ID
	clientMsgDispatcher *network.ClientMsgDispatcher `inject:""` //按 MsgId 分发已认证玩家的业务上行协议
	sessionService      *session.SessionService      `inject:""` //向玩家当前在线 SessionActor 投递下行响应与推送
}

/*
功能: HandlePlayerOnline 加载玩家主档、核验活跃房间是否存活、绑定在线会话并注册周期存盘定时任务
*/
func (playerManager *PlayerManager) HandlePlayerOnline(
	playerActor *playeractor.PlayerActor,
	onlineAsk *rpcpb.PlayerOnlineAsk,
) (*rpcpb.PlayerOnlineAnswer, error) {
	// 1. 懒加载 MongoDB 玩家档案至内存状态
	if playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		if mongo.Db.DbPlayer == nil {
			return &rpcpb.PlayerOnlineAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
		}
		playerDoc, err := mongo.Db.DbPlayer.FindOne(playerActor.ID.PlayerID)
		if err != nil || playerDoc == nil {
			return &rpcpb.PlayerOnlineAnswer{Ok: false, Code: int32(clientpb.ErrorCode_LOGIN_NEED_CREATE_ROLE)}, nil
		}
		playerActor.State.Player = &model.PlayerModel{Doc: playerDoc}

		// 启动脏数据周期存盘协程（随 PlayerActor.Done() 自动退出）与退出落盘钩子
		saveIntervalSec := int(config.Global().PlayerSaveIntervalSec)
		if saveIntervalSec <= 0 {
			saveIntervalSec = 180
		}
		playerManager.startPlayerFlushTicker(playerActor, time.Duration(saveIntervalSec)*time.Second)
		playerActor.OnClose(func() {
			playerManager.SavePlayerNow(playerActor)
		})
	}

	// 2. 更新最新在线会话 ID 与客户端 IP
	playerModel := playerActor.State.Player
	playerModel.SessionID = onlineAsk.GetSessionId()
	if onlineAsk.GetClientIp() != "" && playerModel.Doc.ClientIP != onlineAsk.GetClientIp() {
		playerModel.Doc.ClientIP = onlineAsk.GetClientIp()
		playerModel.Dirty = true
	}

	// 3. 若档案记录了活跃房间号，向 Center 核验房间是否仍在运行（若已销毁则自动清理残留房号）
	activeRoomID := playerModel.Doc.CurrentRoomID
	if activeRoomID != "" {
		routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{
			RoomId: activeRoomID,
		})
		if err == nil && routeAns != nil && routeAns.GetFound() {
			playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
		} else if err == nil && routeAns != nil && !routeAns.GetFound() {
			playerModel.Doc.CurrentRoomID = ""
			playerModel.ActiveRoomNodeID = 0
			playerModel.Dirty = true
			activeRoomID = ""
			playerManager.SavePlayerNow(playerActor)
		}
	}

	// 4. 序列化玩家简要档案返回给 AccountActor 组装登录回包
	briefBytes, err := proto.Marshal(playerModel.BuildPlayerBrief())
	if err != nil {
		return &rpcpb.PlayerOnlineAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
	}
	return &rpcpb.PlayerOnlineAnswer{
		Ok:           true,
		Code:         int32(clientpb.ErrorCode_ERROR_CODE_OK),
		BriefRaw:     briefBytes,
		ActiveRoomId: activeRoomID,
	}, nil
}

/*
功能: HandlePlayerOffline 处理会话断开，立即刷盘并异步通知所在 RoomActor 广播玩家离线状态
*/
func (playerManager *PlayerManager) HandlePlayerOffline(
	playerActor *playeractor.PlayerActor,
	offlineAsk *rpcpb.PlayerOfflineAsk,
) (*rpcpb.PlayerOfflineAnswer, error) {
	if playerActor.State.Player == nil {
		return &rpcpb.PlayerOfflineAnswer{Ok: true}, nil
	}
	playerModel := playerActor.State.Player
	if offlineAsk.GetSessionId() > 0 && playerModel.SessionID != offlineAsk.GetSessionId() {
		return &rpcpb.PlayerOfflineAnswer{Ok: true}, nil
	}
	playerModel.SessionID = 0
	playerManager.SavePlayerNow(playerActor)

	// 若玩家正在牌桌房间内，异步通知目标 Room 节点标记其离线（不退房，等待断线重连）
	if playerModel.Doc.CurrentRoomID != "" && playerModel.ActiveRoomNodeID > 0 {
		rpc.PostRoom(playerModel.ActiveRoomNodeID, rpcpb.RoomRpcServiceClient.SetPlayerOffline, &rpcpb.RoomSetPlayerOfflineAsk{
			RoomId:     playerModel.Doc.CurrentRoomID,
			PlayerId:   playerModel.Doc.PlayerID,
			GameNodeId: playerManager.appConfig.Node.ID,
		})
	}
	return &rpcpb.PlayerOfflineAnswer{Ok: true}, nil
}

/*
功能: HandlePlayerClientRequest 在 PlayerActor 邮箱内串行分发已认证玩家的全部业务上行请求
*/
func (playerManager *PlayerManager) HandlePlayerClientRequest(
	playerActor *playeractor.PlayerActor,
	requestAsk *rpcpb.PlayerClientRequestAsk,
) (*rpcpb.PlayerClientRequestAnswer, error) {
	if playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		return &rpcpb.PlayerClientRequestAnswer{Ok: false}, nil
	}
	messageID := clientpb.MsgId(requestAsk.GetMsgId())
	dispatched := network.Dispatch(playerManager.clientMsgDispatcher, playerActor, messageID, requestAsk.GetBody())
	if !dispatched {
		slog.Warn("unhandled player client request", "playerId", playerActor.ID.PlayerID, "msgId", messageID.String())
	}
	return &rpcpb.PlayerClientRequestAnswer{Ok: dispatched}, nil
}

/*
功能: HandlePlayerPushClientMsg 将 RoomActor 或后台发来的下行协议字节投递给玩家当前在线 SessionActor
*/
func (playerManager *PlayerManager) HandlePlayerPushClientMsg(
	playerActor *playeractor.PlayerActor,
	pushAsk *rpcpb.PlayerPushClientMsgAsk,
) (*rpcpb.PlayerPushClientMsgAnswer, error) {
	if playerActor.State.Player == nil || playerActor.State.Player.SessionID <= 0 {
		return &rpcpb.PlayerPushClientMsgAnswer{Pushed: false}, nil
	}
	playerManager.sessionService.PostSessionActorSendRaw(playerActor.State.Player.SessionID, pushAsk.GetMsgId(), pushAsk.GetBody())
	return &rpcpb.PlayerPushClientMsgAnswer{Pushed: true}, nil
}

/*
功能: HandlePlayerRoomEnded 房间结束/退房/未开局解散后清理玩家房号、追加大局战绩并退还预扣房卡
*/
func (playerManager *PlayerManager) HandlePlayerRoomEnded(
	playerActor *playeractor.PlayerActor,
	endedAsk *rpcpb.PlayerRoomEndedAsk,
) (*rpcpb.PlayerRoomEndedAnswer, error) {
	if !playerManager.ensurePlayerLoaded(playerActor) {
		return &rpcpb.PlayerRoomEndedAnswer{Ok: false}, nil
	}
	playerModel := playerActor.State.Player
	doc := playerModel.Doc

	// 1. 仅当匹配当前房号时清理玩家所在房间状态
	if endedAsk.GetRoomId() == "" || doc.CurrentRoomID == endedAsk.GetRoomId() {
		doc.CurrentRoomID = ""
		playerModel.ActiveRoomNodeID = 0
		playerModel.Dirty = true
	}

	// 2. 若未开局房主解散触发房卡退还，立即原子退卡并实时推送客户端刷新余额
	if endedAsk.GetRefundGems() > 0 {
		doc.Gems += endedAsk.GetRefundGems()
		playerModel.Dirty = true
		playerManager.SendProtoToPlayer(playerActor, clientpb.MsgId_PLAYER_CURRENCY_PUSH, &clientpb.PlayerCurrencyPush{
			Coins:     doc.Coins,
			Gems:      doc.Gems,
			GemsDelta: endedAsk.GetRefundGems(),
			Reason:    endedAsk.GetRefundReason(),
		})
	}

	// 3. 若附带大局战绩摘要，头插追加至 DbPlayer.History 并按 Luban HistoryLimit 截断保留
	if len(endedAsk.GetHistorySummaryRaw()) > 0 {
		pbSummary := &clientpb.RoomHistorySummary{}
		if err := proto.Unmarshal(endedAsk.GetHistorySummaryRaw(), pbSummary); err == nil && pbSummary.GetRoomUuid() != "" {
			seats := make([]dbplayer.RoomHistorySeat, 0, len(pbSummary.GetSeats()))
			for _, pbSeat := range pbSummary.GetSeats() {
				seats = append(seats, dbplayer.RoomHistorySeat{
					PlayerID: pbSeat.GetPlayerId(),
					Nickname: pbSeat.GetNickname(),
					Score:    pbSeat.GetScore(),
					IsBot:    pbSeat.GetIsBot(),
				})
			}
			newItem := dbplayer.RoomHistorySummary{
				RoomUUID:   pbSummary.GetRoomUuid(),
				RoomID:     pbSummary.GetRoomId(),
				GameType:   int32(pbSummary.GetGameType()),
				TotalGames: pbSummary.GetTotalGames(),
				CreateTime: pbSummary.GetCreateTime(),
				Seats:      seats,
			}
			historyLimit := int(config.Global().HistoryLimit)
			if historyLimit <= 0 {
				historyLimit = 20
			}
			updatedHistory := make([]dbplayer.RoomHistorySummary, 0, len(doc.History)+1)
			updatedHistory = append(updatedHistory, newItem)
			for _, existing := range doc.History {
				if existing.RoomUUID == newItem.RoomUUID {
					continue
				}
				updatedHistory = append(updatedHistory, existing)
				if len(updatedHistory) >= historyLimit {
					break
				}
			}
			doc.History = updatedHistory
			playerModel.Dirty = true
		}
	}

	playerManager.SavePlayerNow(playerActor)
	return &rpcpb.PlayerRoomEndedAnswer{Ok: true}, nil
}

/*
功能: HandlePlayerModifyCurrency 处理 Insight 后台对在线玩家的房卡/金币充扣，串行入账落盘并实时推包
*/
func (playerManager *PlayerManager) HandlePlayerModifyCurrency(
	playerActor *playeractor.PlayerActor,
	modifyAsk *rpcpb.PlayerModifyCurrencyAsk,
) (*rpcpb.PlayerModifyCurrencyAnswer, error) {
	if !playerManager.ensurePlayerLoaded(playerActor) {
		return &rpcpb.PlayerModifyCurrencyAnswer{Ok: false, Message: "玩家档案不存在"}, nil
	}
	doc := playerActor.State.Player.Doc
	nextGems := doc.Gems + modifyAsk.GetGemsDelta()
	nextCoins := doc.Coins + modifyAsk.GetCoinsDelta()
	if nextGems < 0 || nextCoins < 0 {
		return &rpcpb.PlayerModifyCurrencyAnswer{Ok: false, Message: "扣减后余额不能为负数"}, nil
	}
	doc.Gems = nextGems
	doc.Coins = nextCoins
	playerActor.State.Player.Dirty = true
	playerManager.SavePlayerNow(playerActor)

	reason := modifyAsk.GetReason()
	if reason == "" {
		reason = "运维后台房卡调整"
	}
	playerManager.SendProtoToPlayer(playerActor, clientpb.MsgId_PLAYER_CURRENCY_PUSH, &clientpb.PlayerCurrencyPush{
		Coins:     doc.Coins,
		Gems:      doc.Gems,
		GemsDelta: modifyAsk.GetGemsDelta(),
		Reason:    reason,
	})
	return &rpcpb.PlayerModifyCurrencyAnswer{
		Ok:       true,
		Message:  "ok",
		NewGems:  doc.Gems,
		NewCoins: doc.Coins,
	}, nil
}

/*
功能: HandlePlayerGetSummary 返回在线玩家实时内存摘要（供 Insight 运维后台只读）
*/
func (playerManager *PlayerManager) HandlePlayerGetSummary(
	playerActor *playeractor.PlayerActor,
) (*rpcpb.PlayerGetSummaryAnswer, error) {
	if playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		return &rpcpb.PlayerGetSummaryAnswer{Ok: false}, nil
	}
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	return &rpcpb.PlayerGetSummaryAnswer{
		Ok:            true,
		PlayerId:      doc.PlayerID,
		AccountKey:    doc.AccountKey,
		Nickname:      doc.Nickname,
		Sex:           doc.Sex,
		Coins:         doc.Coins,
		Gems:          doc.Gems,
		CurrentRoomId: doc.CurrentRoomID,
		Online:        playerModel.SessionID > 0,
		UpdatedAt:     doc.UpdatedAt,
	}, nil
}

/*
功能: HandlePlayerFlushTick 周期脏数据定时落盘
*/
func (playerManager *PlayerManager) HandlePlayerFlushTick(
	playerActor *playeractor.PlayerActor,
) (*rpcpb.PlayerFlushTickAnswer, error) {
	playerManager.SavePlayerNow(playerActor)
	return &rpcpb.PlayerFlushTickAnswer{Ok: true}, nil
}

/*
功能: HandlePlayerShutdown 停服强制刷盘并关闭 PlayerActor
*/
func (playerManager *PlayerManager) HandlePlayerShutdown(
	playerActor *playeractor.PlayerActor,
) (*rpcpb.PlayerShutdownAnswer, error) {
	playerManager.SavePlayerNow(playerActor)
	playerActor.Close()
	return &rpcpb.PlayerShutdownAnswer{Ok: true}, nil
}

/*
功能: SendProtoToPlayer 向当前在线玩家关联的 SessionActor 发送 Protobuf 响应或推送
*/
func (playerManager *PlayerManager) SendProtoToPlayer(
	playerActor *playeractor.PlayerActor,
	messageID clientpb.MsgId,
	protoMessage proto.Message,
) {
	if playerActor == nil || playerActor.State.Player == nil || playerActor.State.Player.SessionID <= 0 {
		return
	}
	playerManager.sessionService.PostSessionActorSendProto(playerActor.State.Player.SessionID, messageID, protoMessage)
}

/*
功能: SavePlayerNow 若当前玩家档案存在脏标记则立即同步持久化至 MongoDB db_player
*/
func (playerManager *PlayerManager) SavePlayerNow(playerActor *playeractor.PlayerActor) {
	if playerActor == nil || playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		return
	}
	if !playerActor.State.Player.Dirty {
		return
	}
	doc := playerActor.State.Player.Doc
	doc.UpdatedAt = clock.NowMillis()
	if mongo.Db.DbPlayer != nil {
		if err := mongo.Db.DbPlayer.Replace(doc.PlayerID, doc); err != nil {
			slog.Error("save db_player failed", "playerId", doc.PlayerID, "error", err)
			return
		}
	}
	playerActor.State.Player.Dirty = false
}

/*
功能: ensurePlayerLoaded 确保离线回调到达时 PlayerActor 也能按需加载档案落盘
*/
func (playerManager *PlayerManager) ensurePlayerLoaded(playerActor *playeractor.PlayerActor) bool {
	if playerActor.State.Player != nil && playerActor.State.Player.Doc != nil {
		return true
	}
	if mongo.Db.DbPlayer == nil {
		return false
	}
	doc, err := mongo.Db.DbPlayer.FindOne(playerActor.ID.PlayerID)
	if err != nil || doc == nil {
		return false
	}
	playerActor.State.Player = &model.PlayerModel{Doc: doc}
	return true
}

/*
功能: startPlayerFlushTicker 启动随 PlayerActor 生命周期自动退出的周期脏数据落盘定时器
*/
func (playerManager *PlayerManager) startPlayerFlushTicker(playerActor *playeractor.PlayerActor, interval time.Duration) {
	actorID := playerActor.ID
	doneCh := playerActor.Done()
	go func() {
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		for {
			select {
			case <-doneCh:
				return
			case <-ticker.C:
				_ = commonactor.PostProto(actorID, &rpcpb.PlayerFlushTickAsk{})
			}
		}
	}()
}
