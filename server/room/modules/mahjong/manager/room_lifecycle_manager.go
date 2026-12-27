package manager

import (
	"fmt"
	"log/slog"
	"math/rand/v2"
	"time"

	"google.golang.org/protobuf/proto"

	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/configcenter"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/db/mahjong"
	dbplayer "simplegoactor/server/common/db/player"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
麻将房间生命周期管理器（负责建房、入座、重连、离座、未开局解散、AI 机器人增删、DB 镜像与销毁清理）
*/
type RoomLifecycleManager struct {
	appConfig            *config.AppConfig                  `inject:""` //读取本 Room 节点槽位 ID
	runtimeConfigService *configcenter.RuntimeConfigService `inject:""` //读取热更配置 debug.yml（AI 机器人开关）
	roomPushManager      *RoomPushManager                   `inject:""` //跨节点向房间内真人玩家推送座位变动与解散通知
	roomProtoManager     *RoomProtoManager                  `inject:""` //转换 RoomSnapshot / GameSyncPush Protobuf
}

/*
功能: HandleCreateRoom 在 RoomActor 内初始化新房间、让房主落座 0 号位、落库 db_room 并启动 500ms 周期 Tick
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleCreateRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomCreateAsk,
) (*rpcpb.RoomCreateAnswer, error) {
	pbConf := &clientpb.RoomConf{}
	if err := proto.Unmarshal(ask.GetConfRaw(), pbConf); err != nil {
		return &rpcpb.RoomCreateAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_CONF_INVALID)}, nil
	}

	nowSec := clock.NowMillis() / 1000
	room := &model.RoomModel{
		RoomID:     ask.GetRoomId(),
		RoomUUID:   ask.GetRoomUuid(),
		RoomNodeID: roomLifecycleManager.appConfig.Node.ID,
		Conf: mahjong.RoomConf{
			GameType:        int32(pbConf.GetGameType()),
			BaseScoreIndex:  pbConf.GetBaseScoreIndex(),
			BaseScore:       pbConf.GetBaseScore(),
			ZimoRule:        pbConf.GetZimoRule(),
			DianGangHuaRule: pbConf.GetDianGangHuaRule(),
			HuanSanZhang:    pbConf.GetHuanSanZhang(),
			JiangDui:        pbConf.GetJiangDui(),
			MenQing:         pbConf.GetMenQing(),
			TianDiHu:        pbConf.GetTianDiHu(),
			MaxFanIndex:     pbConf.GetMaxFanIndex(),
			MaxFan:          pbConf.GetMaxFan(),
			MaxGamesIndex:   pbConf.GetMaxGamesIndex(),
			MaxGames:        pbConf.GetMaxGames(),
			CreatorID:       ask.GetCreator().GetPlayerId(),
		},
		CostGems:   ask.GetCostGems(),
		CostPaid:   false,
		NumOfGames: 0,
		NextButton: 0,
		CreateTime: nowSec,
	}
	for i := int32(0); i < 4; i++ {
		room.Seats[i] = &model.RoomSeatModel{SeatIndex: i}
	}

	// 房主自动落座 0 号位并标记在线
	creator := ask.GetCreator()
	room.Seats[0].PlayerID = creator.GetPlayerId()
	room.Seats[0].Nickname = creator.GetNickname()
	room.Seats[0].Sex = creator.GetSex()
	room.Seats[0].HeadImgURL = creator.GetHeadImgUrl()
	room.Seats[0].ClientIP = creator.GetClientIp()
	room.Seats[0].GameNodeID = creator.GetGameNodeId()
	room.Seats[0].Online = true
	room.Seats[0].Ready = false

	roomActor.State.Room = room
	roomLifecycleManager.PersistRoomMirror(room)
	startRoomTicker(roomActor)

	snapshotRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshotProto(room))
	slog.Info("mahjong room created", "roomId", room.RoomID, "roomUuid", room.RoomUUID, "gameType", room.Conf.GameType, "creatorId", creator.GetPlayerId())
	return &rpcpb.RoomCreateAnswer{
		ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RoomSnapshotRaw: snapshotRaw,
	}, nil
}

/*
功能: HandleJoinRoom 玩家加入指定房间（支持跨 Game 节点同桌入座、重复进入幂等更新路由及 DB 恢复）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleJoinRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomJoinAsk,
) (*rpcpb.RoomJoinAnswer, error) {
	room := roomLifecycleManager.EnsureRoomLoaded(roomActor)
	if room == nil || room.Destroyed {
		return &rpcpb.RoomJoinAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}

	meta := ask.GetPlayer()
	// 1. 若玩家已在房间内，直接更新最新 GameNodeID/IP/在线态并返回快照
	if existingIdx := FindSeatByPlayerID(room, meta.GetPlayerId()); existingIdx >= 0 {
		seat := room.Seats[existingIdx]
		seat.Online = true
		seat.GameNodeID = meta.GetGameNodeId()
		seat.ClientIP = meta.GetClientIp()
		roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_JOINED_PUSH, &clientpb.RoomSeatJoinedPush{
			Seat: roomLifecycleManager.roomProtoManager.BuildSeatInfoProto(seat),
		}, existingIdx)
		snapshotRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshotProto(room))
		return &rpcpb.RoomJoinAnswer{
			ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
			RoomSnapshotRaw: snapshotRaw,
		}, nil
	}

	// 2. 寻找空座位落座
	freeIdx := int32(-1)
	for i := int32(0); i < 4; i++ {
		if room.Seats[i].PlayerID == 0 {
			freeIdx = i
			break
		}
	}
	if freeIdx < 0 {
		return &rpcpb.RoomJoinAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_FULL)}, nil
	}

	seat := room.Seats[freeIdx]
	seat.PlayerID = meta.GetPlayerId()
	seat.Nickname = meta.GetNickname()
	seat.Sex = meta.GetSex()
	seat.HeadImgURL = meta.GetHeadImgUrl()
	seat.ClientIP = meta.GetClientIp()
	seat.GameNodeID = meta.GetGameNodeId()
	seat.Online = true
	seat.Ready = false
	seat.IsBot = false

	roomLifecycleManager.PersistRoomMirror(room)
	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_JOINED_PUSH, &clientpb.RoomSeatJoinedPush{
		Seat: roomLifecycleManager.roomProtoManager.BuildSeatInfoProto(seat),
	}, freeIdx)

	snapshotRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshotProto(room))
	return &rpcpb.RoomJoinAnswer{
		ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RoomSnapshotRaw: snapshotRaw,
	}, nil
}

/*
功能: HandleReconnectPlayer 处理玩家断线重连回桌（刷新最新 GameNodeID 并返回全量房间与牌局快照）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleReconnectPlayer(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomReconnectAsk,
) (*rpcpb.RoomReconnectAnswer, error) {
	room := roomLifecycleManager.EnsureRoomLoaded(roomActor)
	if room == nil || room.Destroyed {
		return &rpcpb.RoomReconnectAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	meta := ask.GetPlayer()
	seatIdx := FindSeatByPlayerID(room, meta.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomReconnectAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	seat := room.Seats[seatIdx]
	seat.Online = true
	seat.GameNodeID = meta.GetGameNodeId()
	if meta.GetClientIp() != "" {
		seat.ClientIP = meta.GetClientIp()
	}

	// 通知同房其他玩家该玩家已重新上线
	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_STATE_PUSH, &clientpb.RoomSeatStatePush{
		PlayerId: seat.PlayerID,
		Online:   true,
	}, seatIdx)

	snapshotRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshotProto(room))
	var syncRaw []byte
	if room.Game != nil {
		syncRaw, _ = proto.Marshal(roomLifecycleManager.roomProtoManager.BuildGameSyncPushProto(room, seatIdx))
	}
	return &rpcpb.RoomReconnectAnswer{
		ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RoomSnapshotRaw: snapshotRaw,
		GameSyncRaw:     syncRaw,
	}, nil
}

/*
功能: HandleSetPlayerOffline 处理某玩家 WS 断开事件（校验旧 GameNodeID 防误覆盖新重连）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleSetPlayerOffline(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSetPlayerOfflineAsk,
) (*rpcpb.RoomSetPlayerOfflineAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
	}
	seat := room.Seats[seatIdx]
	if ask.GetGameNodeId() > 0 && seat.GameNodeID != ask.GetGameNodeId() {
		// 玩家已在另一台 Game 节点重连，忽略旧节点的延迟断线通知
		return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
	}
	seat.Online = false
	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_STATE_PUSH, &clientpb.RoomSeatStatePush{
		PlayerId: seat.PlayerID,
		Online:   false,
	}, seatIdx)
	return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
}

/*
功能: HandleLeaveRoom 处理未开局非房主退出房间（严格修复原版 isCreator 漏传 roomId 漏洞）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleLeaveRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomLeaveAsk,
) (*rpcpb.RoomLeaveAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.NumOfGames > 0 || room.Game != nil {
		return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}
	if room.Conf.CreatorID == ask.GetPlayerId() {
		return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_CREATOR_MUST_DISMISS)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	leftPlayerID := room.Seats[seatIdx].PlayerID
	room.Seats[seatIdx] = &model.RoomSeatModel{SeatIndex: seatIdx}
	roomLifecycleManager.PersistRoomMirror(room)
	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_LEFT_PUSH, &clientpb.RoomSeatLeftPush{
		SeatIndex: seatIdx,
		PlayerId:  leftPlayerID,
	}, define.MahjongSeatNone)

	// 若房内已无任何真人玩家则自动销毁房间
	if countHumanPlayers(room) == 0 {
		roomLifecycleManager.DestroyRoomAndCleanup(roomActor, false, "", nil)
	}
	return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleDismissRoom 处理未开局房主直接解散房间（踢出全员并退还预扣房卡）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleDismissRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomDismissAsk,
) (*rpcpb.RoomDismissAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomDismissAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.NumOfGames > 0 || room.Game != nil {
		return &rpcpb.RoomDismissAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}
	if room.Conf.CreatorID != ask.GetPlayerId() {
		return &rpcpb.RoomDismissAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_NOT_CREATOR)}, nil
	}

	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DISMISSED_PUSH, &clientpb.RoomDismissedPush{
		RoomId: room.RoomID,
		Reason: "房主已解散房间",
	}, define.MahjongSeatNone)

	refund := !room.CostPaid && room.CostGems > 0
	roomLifecycleManager.DestroyRoomAndCleanup(roomActor, refund, "未开局解散房间退还房卡", nil)
	return &rpcpb.RoomDismissAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleAddBot 处理未开局房主添加 AI 调试机器人补位（受 debug.yml allow_room_bot 开关控制）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleAddBot(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomAddBotAsk,
) (*rpcpb.RoomAddBotAnswer, error) {
	if !roomLifecycleManager.runtimeConfigService.Debug().AllowRoomBot {
		return &rpcpb.RoomAddBotAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_BOT_DISABLED)}, nil
	}
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomAddBotAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.NumOfGames > 0 || room.Game != nil {
		return &rpcpb.RoomAddBotAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}
	if room.Conf.CreatorID != ask.GetPlayerId() {
		return &rpcpb.RoomAddBotAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_NOT_CREATOR)}, nil
	}

	added := int32(0)
	for i := int32(0); i < 4; i++ {
		if room.Seats[i].PlayerID != 0 {
			continue
		}
		botID := int64(define.BotPlayerIDBase) - int64(i+1)
		seat := room.Seats[i]
		seat.PlayerID = botID
		seat.Nickname = generateBotNickname(i)
		seat.Sex = int32((i % 2) + 1)
		seat.ClientIP = "127.0.0.1"
		seat.Online = true
		seat.Ready = true
		seat.IsBot = true
		added++

		roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_JOINED_PUSH, &clientpb.RoomSeatJoinedPush{
			Seat: roomLifecycleManager.roomProtoManager.BuildSeatInfoProto(seat),
		}, define.MahjongSeatNone)

		if !ask.GetFillAll() {
			break
		}
	}
	if added == 0 {
		return &rpcpb.RoomAddBotAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_FULL)}, nil
	}
	roomLifecycleManager.PersistRoomMirror(room)
	return &rpcpb.RoomAddBotAnswer{
		ErrorCode:  int32(clientpb.ErrorCode_ERROR_CODE_OK),
		AddedCount: added,
	}, nil
}

/*
功能: HandleRemoveBot 处理未开局房主移除 AI 调试机器人
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleRemoveBot(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomRemoveBotAsk,
) (*rpcpb.RoomRemoveBotAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomRemoveBotAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.NumOfGames > 0 || room.Game != nil {
		return &rpcpb.RoomRemoveBotAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}
	if room.Conf.CreatorID != ask.GetPlayerId() {
		return &rpcpb.RoomRemoveBotAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_NOT_CREATOR)}, nil
	}

	removed := int32(0)
	for i := int32(3); i >= 0; i-- {
		seat := room.Seats[i]
		if !seat.IsBot || seat.PlayerID == 0 {
			continue
		}
		if !ask.GetRemoveAll() && ask.GetSeatIndex() >= 0 && ask.GetSeatIndex() != i {
			continue
		}
		botID := seat.PlayerID
		room.Seats[i] = &model.RoomSeatModel{SeatIndex: i}
		removed++
		roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_LEFT_PUSH, &clientpb.RoomSeatLeftPush{
			SeatIndex: i,
			PlayerId:  botID,
		}, define.MahjongSeatNone)
		if !ask.GetRemoveAll() {
			break
		}
	}
	if removed == 0 {
		return &rpcpb.RoomRemoveBotAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_BOT_NOT_FOUND)}, nil
	}
	roomLifecycleManager.PersistRoomMirror(room)
	return &rpcpb.RoomRemoveBotAnswer{
		ErrorCode:    int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RemovedCount: removed,
	}, nil
}

/*
功能: HandleGetRoomSnapshot 供 Insight 运维后台查询单个房间的实时状态与座位详情
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleGetRoomSnapshot(
	roomActor *roomactor.RoomActor,
) (*rpcpb.RoomGetSnapshotAnswer, error) {
	room := roomLifecycleManager.EnsureRoomLoaded(roomActor)
	if room == nil || room.Destroyed {
		return &rpcpb.RoomGetSnapshotAnswer{Found: false}, nil
	}
	phase := int32(clientpb.RoomPhase_ROOM_PHASE_IDLE)
	remainMJ := int32(0)
	if room.Game != nil {
		phase = int32(room.Game.Phase)
		remainMJ = int32(len(room.Game.Mahjongs)) - room.Game.CurrentIndex
		if remainMJ < 0 {
			remainMJ = 0
		}
	}
	snapshotRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshotProto(room))
	return &rpcpb.RoomGetSnapshotAnswer{
		Found:           true,
		RoomId:          room.RoomID,
		RoomUuid:        room.RoomUUID,
		GameType:        room.Conf.GameType,
		Phase:           phase,
		NumOfGames:      room.NumOfGames,
		MaxGames:        room.Conf.MaxGames,
		RemainMjCount:   remainMJ,
		CreateTime:      room.CreateTime,
		RoomSnapshotRaw: snapshotRaw,
	}, nil
}

/*
功能: HandleShutdown 优雅停服持久化活跃房间镜像并关闭 RoomActor
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleShutdown(
	roomActor *roomactor.RoomActor,
) (*rpcpb.RoomShutdownAnswer, error) {
	if roomActor.State.Room != nil && !roomActor.State.Room.Destroyed {
		roomLifecycleManager.PersistRoomMirror(roomActor.State.Room)
	}
	roomActor.Close()
	return &rpcpb.RoomShutdownAnswer{Ok: true}, nil
}

/*
功能: EnsureRoomLoaded 若内存尚无房间实例则尝试从 MongoDB db_room 恢复未完结房间（兼容节点重启）
*/
func (roomLifecycleManager *RoomLifecycleManager) EnsureRoomLoaded(roomActor *roomactor.RoomActor) *model.RoomModel {
	if roomActor.State.Room != nil {
		return roomActor.State.Room
	}
	if mongo.Db.DbRoom == nil {
		return nil
	}
	schema := mongo.Schema[db.DbRoom]()
	doc, err := mongo.Db.DbRoom.FindFirst(mongo.Eq(schema, &schema.RoomID, roomActor.ID.RoomID))
	if err != nil || doc == nil {
		return nil
	}

	room := &model.RoomModel{
		RoomID:     doc.RoomID,
		RoomUUID:   doc.RoomUUID,
		RoomNodeID: roomLifecycleManager.appConfig.Node.ID,
		Conf:       doc.Conf,
		CostGems:   doc.CostGems,
		CostPaid:   doc.CostPaid,
		NumOfGames: doc.NumOfGames,
		NextButton: doc.NextButton,
		CreateTime: doc.CreateTime,
	}
	for i := int32(0); i < 4; i++ {
		seat := &model.RoomSeatModel{SeatIndex: i}
		if int(i) < len(doc.Seats) {
			ds := doc.Seats[i]
			seat.PlayerID = ds.PlayerID
			seat.Nickname = ds.Nickname
			seat.Sex = ds.Sex
			seat.HeadImgURL = ds.HeadImgURL
			seat.Score = ds.Score
			seat.IsBot = ds.IsBot
			if ds.IsBot {
				seat.Online = true
				seat.Ready = true
			}
		}
		room.Seats[i] = seat
	}
	roomActor.State.Room = room
	startRoomTicker(roomActor)
	return room
}

/*
功能: PersistRoomMirror 将房间最新跨局镜像状态同步落库至 MongoDB db_room
*/
func (roomLifecycleManager *RoomLifecycleManager) PersistRoomMirror(room *model.RoomModel) {
	if room == nil || room.Destroyed || mongo.Db.DbRoom == nil {
		return
	}
	seats := make([]mahjong.DbRoomSeat, 4)
	for i := 0; i < 4; i++ {
		s := room.Seats[i]
		seats[i] = mahjong.DbRoomSeat{
			SeatIndex:  s.SeatIndex,
			PlayerID:   s.PlayerID,
			Nickname:   s.Nickname,
			Sex:        s.Sex,
			HeadImgURL: s.HeadImgURL,
			Score:      s.Score,
			IsBot:      s.IsBot,
		}
	}
	doc := &db.DbRoom{
		RoomUUID:   room.RoomUUID,
		RoomID:     room.RoomID,
		RoomNodeID: room.RoomNodeID,
		Conf:       room.Conf,
		CostGems:   room.CostGems,
		CostPaid:   room.CostPaid,
		NumOfGames: room.NumOfGames,
		NextButton: room.NextButton,
		Seats:      seats,
		CreateTime: room.CreateTime,
		UpdatedAt:  clock.NowMillis(),
	}
	_ = mongo.Db.DbRoom.Replace(room.RoomUUID, doc)
}

/*
功能: DestroyRoomAndCleanup 销毁房间、删除 db_room、注销 Center 路由并异步通知所有真人玩家清理房号/退卡/写战绩
*/
func (roomLifecycleManager *RoomLifecycleManager) DestroyRoomAndCleanup(
	roomActor *roomactor.RoomActor,
	refundCreatorGems bool,
	refundReason string,
	historySummaryRaw []byte,
) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return
	}
	room.Destroyed = true

	// 1. 删除 MongoDB 活跃房间记录
	if mongo.Db.DbRoom != nil {
		_, _ = mongo.Db.DbRoom.DeleteOne(room.RoomUUID)
	}

	// 2. 异步释放 Center 6 位房间号目录路由
	rpc.PostCenter(rpcpb.CenterRpcServiceClient.ReleaseRoomRoute, &rpcpb.CenterReleaseRoomRouteAsk{
		RoomId:     room.RoomID,
		RoomUuid:   room.RoomUUID,
		RoomNodeId: room.RoomNodeID,
	})

	// 3. 通知每个真人玩家清理 CurrentRoomID、追加战绩摘要并处理未开局退房卡
	for i := 0; i < 4; i++ {
		seat := room.Seats[i]
		if seat == nil || seat.PlayerID <= 0 || seat.IsBot {
			continue
		}
		refund := int64(0)
		if refundCreatorGems && seat.PlayerID == room.Conf.CreatorID {
			refund = room.CostGems
		}
		if seat.Online && seat.GameNodeID > 0 {
			rpc.PostGame(seat.GameNodeID, rpcpb.GameRpcServiceClient.NotifyRoomEnded, &rpcpb.GameNotifyRoomEndedAsk{
				PlayerId:          seat.PlayerID,
				RoomId:            room.RoomID,
				RefundGems:        refund,
				RefundReason:      refundReason,
				HistorySummaryRaw: historySummaryRaw,
			})
		} else {
			// 离线玩家直接同步清理数据库记录，保证下次登录不卡残留房号且退卡不丢失
			cleanupOfflinePlayerRoomState(seat.PlayerID, room.RoomID, refund, historySummaryRaw)
		}
	}

	roomActor.Close()
}

/*
功能: cleanupOfflinePlayerRoomState 离线玩家在房间结束时直接持久化清理房号、退房卡并归档战绩摘要
*/
func cleanupOfflinePlayerRoomState(playerID int64, roomID string, refundGems int64, historySummaryRaw []byte) {
	if mongo.Db.DbPlayer == nil {
		return
	}
	doc, err := mongo.Db.DbPlayer.FindOne(playerID)
	if err != nil || doc == nil {
		return
	}
	if doc.CurrentRoomID == roomID {
		doc.CurrentRoomID = ""
	}
	if refundGems > 0 {
		doc.Gems += refundGems
	}
	if len(historySummaryRaw) > 0 {
		pbSummary := &clientpb.RoomHistorySummary{}
		if err := proto.Unmarshal(historySummaryRaw, pbSummary); err == nil && pbSummary.GetRoomUuid() != "" {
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
			limit := int(config.Global().HistoryLimit)
			if limit <= 0 {
				limit = 20
			}
			updated := make([]dbplayer.RoomHistorySummary, 0, len(doc.History)+1)
			updated = append(updated, newItem)
			for _, ex := range doc.History {
				if ex.RoomUUID == newItem.RoomUUID {
					continue
				}
				updated = append(updated, ex)
				if len(updated) >= limit {
					break
				}
			}
			doc.History = updated
		}
	}
	doc.UpdatedAt = clock.NowMillis()
	_ = mongo.Db.DbPlayer.Replace(doc.PlayerID, doc)
}

/*
功能: FindSeatByPlayerID 在房间 4 座位中查找指定玩家 ID 的座位索引（未找到返回 -1）
*/
func FindSeatByPlayerID(room *model.RoomModel, playerID int64) int32 {
	if room == nil || playerID == 0 {
		return define.MahjongSeatNone
	}
	for i := int32(0); i < 4; i++ {
		if room.Seats[i] != nil && room.Seats[i].PlayerID == playerID {
			return i
		}
	}
	return define.MahjongSeatNone
}

/*
功能: countHumanPlayers 统计房间内真人玩家数量
*/
func countHumanPlayers(room *model.RoomModel) int {
	cnt := 0
	for i := 0; i < 4; i++ {
		if room.Seats[i] != nil && room.Seats[i].PlayerID > 0 && !room.Seats[i].IsBot {
			cnt++
		}
	}
	return cnt
}

/*
功能: generateBotNickname 基于 Luban RandomNameConfig 生成机器人随机国风昵称
*/
func generateBotNickname(seatIndex int32) string {
	var prefixes []string
	var suffixes []string
	for _, entry := range config.Tables().TbRandomNameConfig.GetDataList() {
		if entry.PartType == 1 {
			prefixes = append(prefixes, entry.Text)
		} else if entry.PartType == 2 {
			suffixes = append(suffixes, entry.Text)
		}
	}
	if len(prefixes) > 0 && len(suffixes) > 0 {
		return fmt.Sprintf("[AI]%s%s", prefixes[rand.IntN(len(prefixes))], suffixes[rand.IntN(len(suffixes))])
	}
	return fmt.Sprintf("[AI]雀友%d号", seatIndex+1)
}

/*
功能: startRoomTicker 启动随 RoomActor.Done() 自动退出的 500ms 周期 Tick 驱动协程
*/
func startRoomTicker(roomActor *roomactor.RoomActor) {
	actorID := roomActor.ID
	doneCh := roomActor.Done()
	go func() {
		ticker := time.NewTicker(300 * time.Millisecond)
		defer ticker.Stop()
		for {
			select {
			case <-doneCh:
				return
			case <-ticker.C:
				_ = commonactor.PostProto(actorID, &rpcpb.RoomTickAsk{})
			}
		}
	}()
}
