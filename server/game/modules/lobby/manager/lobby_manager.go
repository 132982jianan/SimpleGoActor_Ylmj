package manager

import (
	"strings"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/common/xls"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
大厅领域管理器，在 PlayerActor 内处理余额刷新、创房预扣房卡、进房寻址、断线重连及战绩录像查询
*/
type LobbyManager struct {
	appConfig     *config.AppConfig     `inject:""` //读取本 Game 节点槽位 ID 用于注册给独立 Room 节点回推路由
	playerService *player.PlayerService `inject:""` //向客户端回发协议响应并触发玩家脏数据同步落盘
}

/*
功能: HandleGetPlayerStatus 刷新并返回玩家最新金币、房卡余额及当前所在房间号
*/
func (lobbyManager *LobbyManager) HandleGetPlayerStatus(playerActor *playeractor.PlayerActor) {
	doc := playerActor.State.Player.Doc
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_PLAYER_STATUS_RESP, &clientpb.GetPlayerStatusResp{
		Code:         clientpb.ErrorCode_ERROR_CODE_OK,
		Coins:        doc.Coins,
		Gems:         doc.Gems,
		ActiveRoomId: doc.CurrentRoomID,
	})
}

/*
功能: HandleCreateRoom 校验玩法规则与房卡余额、经 Center 分配唯一 6 位房号与独立 Room 节点并建房入座
*/
func (lobbyManager *LobbyManager) HandleCreateRoom(playerActor *playeractor.PlayerActor, req *clientpb.CreateRoomReq) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc

	// 1. 校验玩家当前不处于未结束房间中
	if doc.CurrentRoomID != "" {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_ROOM_RESP, &clientpb.CreateRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ALREADY_IN_ROOM,
		})
		return
	}

	// 2. 基于 Luban RoomRuleConfig 校验玩法档位合法性并计算房卡消耗
	normalizedConf, costGems, ok := validateAndNormalizeRoomConf(req.GetConf(), doc.PlayerID)
	if !ok {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_ROOM_RESP, &clientpb.CreateRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ROOM_CONF_INVALID,
		})
		return
	}
	if doc.Gems < costGems {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_ROOM_RESP, &clientpb.CreateRoomResp{
			Code:     clientpb.ErrorCode_LOBBY_GEMS_NOT_ENOUGH,
			LeftGems: doc.Gems,
		})
		return
	}

	// 3. 向 Center RoomDirectoryActor 申请全局唯一 6 位房号与低负载 Room 节点
	allocAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.AllocRoom, &rpcpb.CenterAllocRoomAsk{
		CreatorId: doc.PlayerID,
		GameType:  int32(normalizedConf.GetGameType()),
	})
	if err != nil || allocAns == nil || !allocAns.GetOk() {
		errCode := clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
		if allocAns != nil && allocAns.GetErrorCode() != 0 {
			errCode = clientpb.ErrorCode(allocAns.GetErrorCode())
		}
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_ROOM_RESP, &clientpb.CreateRoomResp{
			Code: errCode,
		})
		return
	}

	// 4. 在 PlayerActor 内原子预扣房卡并同步落盘（防止重复创房双花），随后调用目标 Room 节点建房
	confRaw, _ := proto.Marshal(normalizedConf)
	doc.Gems -= costGems
	doc.CurrentRoomID = allocAns.GetRoomId()
	playerModel.ActiveRoomNodeID = allocAns.GetRoomNodeId()
	playerModel.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	createAns, rpcErr := rpc.CallRoom(allocAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.CreateRoom, &rpcpb.RoomCreateAsk{
		RoomId:   allocAns.GetRoomId(),
		RoomUuid: allocAns.GetRoomUuid(),
		ConfRaw:  confRaw,
		CostGems: costGems,
		Creator:  lobbyManager.buildPlayerMeta(playerActor),
	})
	if rpcErr != nil || createAns == nil || createAns.GetErrorCode() != int32(clientpb.ErrorCode_ERROR_CODE_OK) {
		// 建房失败立即回滚房卡、玩家房号并释放 Center 房间路由
		doc.Gems += costGems
		doc.CurrentRoomID = ""
		playerModel.ActiveRoomNodeID = 0
		playerModel.Dirty = true
		lobbyManager.playerService.SavePlayerNow(playerActor)
		rpc.PostCenter(rpcpb.CenterRpcServiceClient.ReleaseRoomRoute, &rpcpb.CenterReleaseRoomRouteAsk{
			RoomId:     allocAns.GetRoomId(),
			RoomUuid:   allocAns.GetRoomUuid(),
			RoomNodeId: allocAns.GetRoomNodeId(),
		})
		errCode := clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
		if createAns != nil && createAns.GetErrorCode() != 0 {
			errCode = clientpb.ErrorCode(createAns.GetErrorCode())
		}
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_ROOM_RESP, &clientpb.CreateRoomResp{
			Code:     errCode,
			LeftGems: doc.Gems,
		})
		return
	}

	// 5. 返回建房成功快照与预扣后剩余房卡
	roomSnapshot := &clientpb.RoomSnapshot{}
	_ = proto.Unmarshal(createAns.GetRoomSnapshotRaw(), roomSnapshot)
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_ROOM_RESP, &clientpb.CreateRoomResp{
		Code:     clientpb.ErrorCode_ERROR_CODE_OK,
		Room:     roomSnapshot,
		LeftGems: doc.Gems,
	})
}

/*
功能: HandleEnterRoom 通过 Center 查询 6 位房号所在独立 Room 节点并跨节点加入房间
*/
func (lobbyManager *LobbyManager) HandleEnterRoom(playerActor *playeractor.PlayerActor, req *clientpb.EnterRoomReq) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	roomID := strings.TrimSpace(req.GetRoomId())
	if roomID == "" {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_ROOM_RESP, &clientpb.EnterRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM,
		})
		return
	}
	if doc.CurrentRoomID != "" && doc.CurrentRoomID != roomID {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_ROOM_RESP, &clientpb.EnterRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ALREADY_IN_ROOM,
		})
		return
	}

	// 1. 向 Center 查询该 6 位房号所在的独立 Room 节点
	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{
		RoomId: roomID,
	})
	if err != nil || routeAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_ROOM_RESP, &clientpb.EnterRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if !routeAns.GetFound() {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_ROOM_RESP, &clientpb.EnterRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND,
		})
		return
	}

	// 2. 向目标 Room 节点发起加入房间（携带本 Game 节点 ID 供 Room 双向回推）
	joinAns, rpcErr := rpc.CallRoom(routeAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.JoinRoom, &rpcpb.RoomJoinAsk{
		RoomId: roomID,
		Player: lobbyManager.buildPlayerMeta(playerActor),
	})
	if rpcErr != nil || joinAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_ROOM_RESP, &clientpb.EnterRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if joinAns.GetErrorCode() != int32(clientpb.ErrorCode_ERROR_CODE_OK) {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_ROOM_RESP, &clientpb.EnterRoomResp{
			Code: clientpb.ErrorCode(joinAns.GetErrorCode()),
		})
		return
	}

	// 3. 记录玩家当前活跃房号与 Room 节点路由并落盘
	doc.CurrentRoomID = roomID
	playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
	playerModel.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	roomSnapshot := &clientpb.RoomSnapshot{}
	_ = proto.Unmarshal(joinAns.GetRoomSnapshotRaw(), roomSnapshot)
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_ROOM_RESP, &clientpb.EnterRoomResp{
		Code: clientpb.ErrorCode_ERROR_CODE_OK,
		Room: roomSnapshot,
	})
}

/*
功能: HandleReconnectRoom 处理断线重连恢复房间（支持玩家重连落到任意新 Game 节点时无缝接管）
*/
func (lobbyManager *LobbyManager) HandleReconnectRoom(playerActor *playeractor.PlayerActor, req *clientpb.ReconnectRoomReq) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	roomID := strings.TrimSpace(req.GetRoomId())
	if roomID == "" {
		roomID = doc.CurrentRoomID
	}
	if roomID == "" {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_LOBBY_NOT_IN_ROOM,
		})
		return
	}

	// 1. 向 Center 查询最新 Room 节点位置
	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{
		RoomId: roomID,
	})
	if err != nil || routeAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if !routeAns.GetFound() {
		doc.CurrentRoomID = ""
		playerModel.ActiveRoomNodeID = 0
		playerModel.Dirty = true
		lobbyManager.playerService.SavePlayerNow(playerActor)
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND,
		})
		return
	}

	// 2. 通知 RoomActor 更新该玩家当前最新的 GameNodeID 并获取全量房间+牌局快照
	recAns, rpcErr := rpc.CallRoom(routeAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.ReconnectPlayer, &rpcpb.RoomReconnectAsk{
		RoomId: roomID,
		Player: lobbyManager.buildPlayerMeta(playerActor),
	})
	if rpcErr != nil || recAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if recAns.GetErrorCode() != int32(clientpb.ErrorCode_ERROR_CODE_OK) {
		if recAns.GetErrorCode() == int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND) || recAns.GetErrorCode() == int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM) {
			doc.CurrentRoomID = ""
			playerModel.ActiveRoomNodeID = 0
			playerModel.Dirty = true
			lobbyManager.playerService.SavePlayerNow(playerActor)
		}
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode(recAns.GetErrorCode()),
		})
		return
	}

	doc.CurrentRoomID = roomID
	playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
	playerModel.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	roomSnapshot := &clientpb.RoomSnapshot{}
	_ = proto.Unmarshal(recAns.GetRoomSnapshotRaw(), roomSnapshot)
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
		Code: clientpb.ErrorCode_ERROR_CODE_OK,
		Room: roomSnapshot,
	})

	// 3. 若牌局正在进行，紧随推送全量 RoomGameSyncPush 恢复客户端手牌/弃牌河/定缺/操作栏/解散投票
	if len(recAns.GetGameSyncRaw()) > 0 {
		syncPush := &clientpb.RoomGameSyncPush{}
		if err := proto.Unmarshal(recAns.GetGameSyncRaw(), syncPush); err == nil {
			lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GAME_SYNC_PUSH, syncPush)
		}
	}
}

/*
功能: HandleGetHistoryList 返回玩家最近大局战绩摘要列表（最多 20 场）
*/
func (lobbyManager *LobbyManager) HandleGetHistoryList(playerActor *playeractor.PlayerActor) {
	doc := playerActor.State.Player.Doc
	pbHistory := make([]*clientpb.RoomHistorySummary, 0, len(doc.History))
	for _, summary := range doc.History {
		pbSeats := make([]*clientpb.RoomHistorySeat, 0, len(summary.Seats))
		for _, seat := range summary.Seats {
			pbSeats = append(pbSeats, &clientpb.RoomHistorySeat{
				PlayerId: seat.PlayerID,
				Nickname: seat.Nickname,
				Score:    seat.Score,
				IsBot:    seat.IsBot,
			})
		}
		pbHistory = append(pbHistory, &clientpb.RoomHistorySummary{
			RoomUuid:   summary.RoomUUID,
			RoomId:     summary.RoomID,
			GameType:   clientpb.GameType(summary.GameType),
			TotalGames: summary.TotalGames,
			CreateTime: summary.CreateTime,
			Seats:      pbSeats,
		})
	}
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_HISTORY_LIST_RESP, &clientpb.GetHistoryListResp{
		Code:    clientpb.ErrorCode_ERROR_CODE_OK,
		History: pbHistory,
	})
}

/*
功能: HandleGetRoomGames 查询指定房间 UUID 下全部已归档小局战绩概要列表
*/
func (lobbyManager *LobbyManager) HandleGetRoomGames(playerActor *playeractor.PlayerActor, req *clientpb.GetRoomGamesReq) {
	roomUUID := strings.TrimSpace(req.GetRoomUuid())
	if roomUUID == "" || mongo.Db.DbGameRecord == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_ROOM_GAMES_RESP, &clientpb.GetRoomGamesResp{
			Code: clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM,
		})
		return
	}
	schema := mongo.Schema[db.DbGameRecord]()
	records, err := mongo.Db.DbGameRecord.FindMany(
		mongo.Eq(schema, &schema.RoomUUID, roomUUID),
		mongo.SortBy(mongo.Asc(schema, &schema.GameIndex)),
		64,
	)
	if err != nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_ROOM_GAMES_RESP, &clientpb.GetRoomGamesResp{
			Code: clientpb.ErrorCode_ERROR_CODE_UNKNOWN,
		})
		return
	}

	pbGames := make([]*clientpb.RoomGameSummary, 0, len(records))
	for _, rec := range records {
		scores := make([]int32, 0, len(rec.Result))
		for _, seatRes := range rec.Result {
			scores = append(scores, seatRes.Score)
		}
		pbGames = append(pbGames, &clientpb.RoomGameSummary{
			GameIndex:  rec.GameIndex,
			CreateTime: rec.CreateTime,
			Scores:     scores,
		})
	}
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_ROOM_GAMES_RESP, &clientpb.GetRoomGamesResp{
		Code:  clientpb.ErrorCode_ERROR_CODE_OK,
		Games: pbGames,
	})
}

/*
功能: HandleGetGameReplay 查询指定房间小局的完整初始盘面与紧凑动作流（供前端逐帧回放）
*/
func (lobbyManager *LobbyManager) HandleGetGameReplay(playerActor *playeractor.PlayerActor, req *clientpb.GetGameReplayReq) {
	roomUUID := strings.TrimSpace(req.GetRoomUuid())
	if roomUUID == "" || req.GetGameIndex() <= 0 || mongo.Db.DbGameRecord == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_GAME_REPLAY_RESP, &clientpb.GetGameReplayResp{
			Code: clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM,
		})
		return
	}
	schema := mongo.Schema[db.DbGameRecord]()
	record, err := mongo.Db.DbGameRecord.FindFirst(mongo.And(
		mongo.Eq(schema, &schema.RoomUUID, roomUUID),
		mongo.Eq(schema, &schema.GameIndex, req.GetGameIndex()),
	))
	if err != nil || record == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_GAME_REPLAY_RESP, &clientpb.GetGameReplayResp{
			Code: clientpb.ErrorCode_LOBBY_HISTORY_NOT_FOUND,
		})
		return
	}

	pbDingQue := make([]clientpb.TileSuit, 0, len(record.BaseInfo.DingQueSuits))
	for _, suit := range record.BaseInfo.DingQueSuits {
		pbDingQue = append(pbDingQue, clientpb.TileSuit(suit))
	}
	pbSeatHolds := make([]*clientpb.ReplaySeatHolds, 0, len(record.BaseInfo.SeatHolds))
	for _, holds := range record.BaseInfo.SeatHolds {
		copiedHolds := make([]int32, len(holds))
		copy(copiedHolds, holds)
		pbSeatHolds = append(pbSeatHolds, &clientpb.ReplaySeatHolds{Holds: copiedHolds})
	}

	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_GAME_REPLAY_RESP, &clientpb.GetGameReplayResp{
		Code: clientpb.ErrorCode_ERROR_CODE_OK,
		Detail: &clientpb.GameReplayDetail{
			RoomUuid:  record.RoomUUID,
			GameIndex: record.GameIndex,
			BaseInfo: &clientpb.ReplayBaseInfo{
				GameType:      clientpb.GameType(record.BaseInfo.GameType),
				ButtonSeat:    record.BaseInfo.ButtonSeat,
				HuanPaiMethod: clientpb.HuanPaiMethod(record.BaseInfo.HuanPaiMethod),
				DingQueSuits:  pbDingQue,
				SeatHolds:     pbSeatHolds,
			},
			ActionRecords: record.ActionRecords,
		},
	})
}

/*
功能: buildPlayerMeta 构造携带当前 GameNodeID 的玩家基础身份元数据供 Room 节点回推
*/
func (lobbyManager *LobbyManager) buildPlayerMeta(playerActor *playeractor.PlayerActor) *rpcpb.RoomPlayerMeta {
	doc := playerActor.State.Player.Doc
	return &rpcpb.RoomPlayerMeta{
		PlayerId:   doc.PlayerID,
		Nickname:   doc.Nickname,
		Sex:        doc.Sex,
		HeadImgUrl: doc.HeadImgURL,
		ClientIp:   doc.ClientIP,
		GameNodeId: lobbyManager.appConfig.Node.ID,
	}
}

/*
功能: validateAndNormalizeRoomConf 依据 Luban RoomRuleConfig 校验创房规则选项并回填权威底分/封顶/局数与房卡消耗
*/
func validateAndNormalizeRoomConf(rawConf *clientpb.RoomConf, creatorID int64) (*clientpb.RoomConf, int64, bool) {
	if rawConf == nil {
		return nil, 0, false
	}
	var ruleCfg *xls.RoomRuleConfig
	for _, candidate := range config.Tables().TbRoomRuleConfig.GetDataList() {
		if int32(candidate.GameType) == int32(rawConf.GetGameType()) {
			ruleCfg = candidate
			break
		}
	}
	if ruleCfg == nil {
		return nil, 0, false
	}
	baseIdx := int(rawConf.GetBaseScoreIndex())
	maxFanIdx := int(rawConf.GetMaxFanIndex())
	maxGamesIdx := int(rawConf.GetMaxGamesIndex())
	if baseIdx < 0 || baseIdx >= len(ruleCfg.BaseScores) ||
		maxFanIdx < 0 || maxFanIdx >= len(ruleCfg.MaxFans) ||
		maxGamesIdx < 0 || maxGamesIdx >= len(ruleCfg.GameCounts) {
		return nil, 0, false
	}
	if rawConf.GetZimoRule() < 0 || rawConf.GetZimoRule() > 2 || rawConf.GetDianGangHuaRule() < 0 || rawConf.GetDianGangHuaRule() > 1 {
		return nil, 0, false
	}
	normalized := &clientpb.RoomConf{
		GameType:        rawConf.GetGameType(),
		BaseScoreIndex:  rawConf.GetBaseScoreIndex(),
		BaseScore:       ruleCfg.BaseScores[baseIdx],
		ZimoRule:        rawConf.GetZimoRule(),
		DianGangHuaRule: rawConf.GetDianGangHuaRule(),
		HuanSanZhang:    rawConf.GetHuanSanZhang(),
		JiangDui:        rawConf.GetJiangDui(),
		MenQing:         rawConf.GetMenQing(),
		TianDiHu:        rawConf.GetTianDiHu(),
		MaxFanIndex:     rawConf.GetMaxFanIndex(),
		MaxFan:          ruleCfg.MaxFans[maxFanIdx],
		MaxGamesIndex:   rawConf.GetMaxGamesIndex(),
		MaxGames:        ruleCfg.GameCounts[maxGamesIdx],
		CreatorId:       creatorID,
	}
	costGems := int64(ruleCfg.GemCosts[maxGamesIdx])
	return normalized, costGems, true
}
