package manager

import (
	"math/rand/v2"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
	"simplegoactor/server/room/modules/mahjong/util"
)

/*
四川麻将核心行牌状态机管理器（完整覆盖血战到底 xzdd 与血流成河 xlch：准备/发牌/换三张/定缺/摸打/碰/明暗弯杠/抢杠胡/过胡/多响）
*/
type RoomPlayManager struct {
	roomPushManager       *RoomPushManager       `inject:""` //向房内真人玩家推送全部麻将牌局事件
	roomProtoManager      *RoomProtoManager      `inject:""` //组装碰杠胡操作提示 Protobuf
	roomLifecycleManager  *RoomLifecycleManager  `inject:""` //持久化房间镜像与座位查找
	roomSettlementManager *RoomSettlementManager `inject:""` //触发单小局/大局结算与录像归档
}

/*
功能: HandleReady 处理玩家点击准备，若 4 人全满且全员就绪则自动发牌开局
*/
func (roomPlayManager *RoomPlayManager) HandleReady(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomReadyAsk,
) (*rpcpb.RoomReadyAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	if room.Game != nil {
		return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}

	room.Seats[seatIdx].Ready = true
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_READY_PUSH, &clientpb.RoomSeatReadyPush{
		PlayerId: ask.GetPlayerId(),
		Ready:    true,
	}, define.MahjongSeatNone)

	roomPlayManager.TryBeginRoundIfAllReady(roomActor)
	return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: TryBeginRoundIfAllReady 检查是否 4 座均已落座并准备完毕，满足则开局发牌进入换三张或定缺阶段
*/
func (roomPlayManager *RoomPlayManager) TryBeginRoundIfAllReady(roomActor *roomactor.RoomActor) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed || room.Game != nil {
		return
	}
	for i := 0; i < 4; i++ {
		if room.Seats[i] == nil || room.Seats[i].PlayerID == 0 || !room.Seats[i].Ready {
			return
		}
	}
	roomPlayManager.beginNewRound(room)
}

/*
功能: beginNewRound 洗牌发牌初始化新一小局，并按房间配置流转至换三张或定缺阶段
*/
func (roomPlayManager *RoomPlayManager) beginNewRound(room *model.RoomModel) {
	// 1. 首局开局核销房卡并递增已开局数
	room.CostPaid = true
	room.NumOfGames++
	for i := 0; i < 4; i++ {
		room.Seats[i].Ready = false
	}

	game := &model.RoundGameModel{
		GameIndex:     room.NumOfGames,
		Phase:         clientpb.RoomPhase_ROOM_PHASE_DING_QUE,
		Mahjongs:      util.BuildAndShuffleDeck(),
		CurrentIndex:  0,
		ButtonSeat:    room.NextButton,
		TurnSeat:      room.NextButton,
		LastChuPai:    define.MahjongTileNone,
		LastChuSeat:   define.MahjongSeatNone,
		HuanPaiMethod: clientpb.HuanPaiMethod_HUAN_PAI_NONE,
		FirstHuSeat:   define.MahjongSeatNone,
		LastHuSeat:    define.MahjongSeatNone,
		CreateTime:    clock.NowMillis() / 1000,
	}
	if room.Conf.HuanSanZhang {
		game.Phase = clientpb.RoomPhase_ROOM_PHASE_HUAN_PAI
	}

	for i := int32(0); i < 4; i++ {
		game.Seats[i] = &model.RoundSeatModel{
			SeatIndex:        i,
			DingQueSuit:      clientpb.TileSuit_TILE_SUIT_UNSET,
			LastFangGangSeat: define.MahjongSeatNone,
			GuoHuFan:         -1,
			TingMap:          make(map[int32]model.TingInfoModel),
		}
	}

	// 2. 每人发 13 张，庄家再多摸第 14 张（共发 53 张）
	seatCursor := game.ButtonSeat
	for i := 0; i < define.MahjongInitDealNum*4; i++ {
		drawTileFromWall(game, seatCursor)
		seatCursor = (seatCursor + 1) % 4
	}
	drawTileFromWall(game, game.ButtonSeat)

	room.Game = game
	roomPlayManager.roomLifecycleManager.PersistRoomMirror(room)

	// 3. 广播开局局数、庄家、剩余牌数与各家手牌
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GAME_NUM_PUSH, &clientpb.RoomGameNumPush{
		NumOfGames: room.NumOfGames,
	}, define.MahjongSeatNone)
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GAME_BEGIN_PUSH, &clientpb.RoomGameBeginPush{
		ButtonSeat: game.ButtonSeat,
	}, define.MahjongSeatNone)
	roomPlayManager.broadcastRemainCount(room, game)
	for i := int32(0); i < 4; i++ {
		roomPlayManager.roomPushManager.SendToSeat(room, i, clientpb.MsgId_ROOM_HOLDS_PUSH, &clientpb.RoomHoldsPush{
			Holds: util.CopySortedTiles(game.Seats[i].Holds),
		})
	}

	// 4. 通知客户端进入换三张或定缺阶段
	if game.Phase == clientpb.RoomPhase_ROOM_PHASE_HUAN_PAI {
		for i := int32(0); i < 4; i++ {
			roomPlayManager.roomPushManager.SendToSeat(room, i, clientpb.MsgId_ROOM_HUAN_PAI_START_PUSH, &clientpb.RoomHuanPaiStartPush{
				SuggestedTiles: util.SuggestHuanSanZhang(game.Seats[i].Holds),
			})
		}
	} else {
		roomPlayManager.enterDingQuePhase(room, game)
	}
}

/*
功能: HandleHuanSanZhang 处理玩家提交 3 张同花色换牌，4 人全提交后随机按对家/下家/上家执行交换并进入定缺
*/
func (roomPlayManager *RoomPlayManager) HandleHuanSanZhang(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomHuanSanZhangAsk,
) (*rpcpb.RoomHuanSanZhangAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Game == nil || room.Game.Phase != clientpb.RoomPhase_ROOM_PHASE_HUAN_PAI {
		return &rpcpb.RoomHuanSanZhangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomHuanSanZhangAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	errCode := roomPlayManager.ExecuteHuanSanZhang(room, seatIdx, ask.GetTile1(), ask.GetTile2(), ask.GetTile3())
	return &rpcpb.RoomHuanSanZhangAnswer{ErrorCode: int32(errCode)}, nil
}

/*
功能: ExecuteHuanSanZhang 执行单座位换三张校验与入队（供真人与 AI 机器人共用）
*/
func (roomPlayManager *RoomPlayManager) ExecuteHuanSanZhang(
	room *model.RoomModel,
	seatIdx int32,
	tile1 int32,
	tile2 int32,
	tile3 int32,
) clientpb.ErrorCode {
	game := room.Game
	if game == nil || game.Phase != clientpb.RoomPhase_ROOM_PHASE_HUAN_PAI {
		return clientpb.ErrorCode_ROOM_STATE_INVALID
	}
	gs := game.Seats[seatIdx]
	if gs.HuanDone {
		return clientpb.ErrorCode_ROOM_HUAN_PAI_INVALID
	}

	tiles := []int32{tile1, tile2, tile3}
	suit0 := util.TileSuit(tile1)
	if !util.IsValidDingQueSuit(suit0) || util.TileSuit(tile2) != suit0 || util.TileSuit(tile3) != suit0 {
		return clientpb.ErrorCode_ROOM_HUAN_PAI_INVALID
	}

	// 校验 3 张牌均在手牌中（支持重复牌，使用临时计数验证）
	needCounts := make(map[int32]int, 3)
	for _, t := range tiles {
		needCounts[t]++
	}
	for t, need := range needCounts {
		if gs.CountMap[t] < need {
			return clientpb.ErrorCode_ROOM_HUAN_PAI_INVALID
		}
	}

	for _, t := range tiles {
		util.RemoveTileFromSeat(gs, t)
	}
	gs.HuanTiles = tiles
	gs.HuanDone = true
	game.HuanPaiDoneCount++

	// 通知本人（附明牌）与他家（隐藏牌面）已完成换牌选择
	roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_HUAN_PAI_NOTIFY_PUSH, &clientpb.RoomHuanPaiNotifyPush{
		SeatIndex: seatIdx,
		HuanTiles: append([]int32(nil), tiles...),
	})
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_HUAN_PAI_NOTIFY_PUSH, &clientpb.RoomHuanPaiNotifyPush{
		SeatIndex: seatIdx,
	}, seatIdx)

	// 4 家全部选完后随机决定交换方向（对家/下家/上家）并执行换牌
	if game.HuanPaiDoneCount >= 4 {
		method := clientpb.HuanPaiMethod(1 + rand.IntN(3)) // 1=OPPOSITE, 2=NEXT, 3=PREV
		game.HuanPaiMethod = method

		var received [4][]int32
		for i := int32(0); i < 4; i++ {
			var srcSeat int32
			switch method {
			case clientpb.HuanPaiMethod_HUAN_PAI_OPPOSITE:
				srcSeat = (i + 2) % 4
			case clientpb.HuanPaiMethod_HUAN_PAI_NEXT:
				srcSeat = (i + 3) % 4
			default:
				srcSeat = (i + 1) % 4
			}
			received[i] = append([]int32(nil), game.Seats[srcSeat].HuanTiles...)
		}

		for i := int32(0); i < 4; i++ {
			for _, t := range received[i] {
				util.AddTileToSeat(game.Seats[i], t)
			}
			roomPlayManager.roomPushManager.SendToSeat(room, i, clientpb.MsgId_ROOM_HOLDS_PUSH, &clientpb.RoomHoldsPush{
				Holds: util.CopySortedTiles(game.Seats[i].Holds),
			})
			roomPlayManager.roomPushManager.SendToSeat(room, i, clientpb.MsgId_ROOM_HUAN_PAI_OVER_PUSH, &clientpb.RoomHuanPaiOverPush{
				Method:        method,
				ReceivedTiles: received[i],
			})
		}
		roomPlayManager.enterDingQuePhase(room, game)
	}
	return clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: enterDingQuePhase 切入定缺阶段并向各家下发推荐最少花色
*/
func (roomPlayManager *RoomPlayManager) enterDingQuePhase(room *model.RoomModel, game *model.RoundGameModel) {
	game.Phase = clientpb.RoomPhase_ROOM_PHASE_DING_QUE
	for i := int32(0); i < 4; i++ {
		roomPlayManager.roomPushManager.SendToSeat(room, i, clientpb.MsgId_ROOM_DING_QUE_START_PUSH, &clientpb.RoomDingQueStartPush{
			SuggestedSuit: util.SuggestDingQueSuit(game.Seats[i].Holds),
		})
	}
}

/*
功能: HandleDingQue 处理玩家提交定缺花色，4 人全定缺后固化回放起手快照并正式开始行牌
*/
func (roomPlayManager *RoomPlayManager) HandleDingQue(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomDingQueAsk,
) (*rpcpb.RoomDingQueAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Game == nil || room.Game.Phase != clientpb.RoomPhase_ROOM_PHASE_DING_QUE {
		return &rpcpb.RoomDingQueAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomDingQueAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	errCode := roomPlayManager.ExecuteDingQue(room, seatIdx, clientpb.TileSuit(ask.GetSuit()))
	return &rpcpb.RoomDingQueAnswer{ErrorCode: int32(errCode)}, nil
}

/*
功能: ExecuteDingQue 执行单座位定缺并在全员定缺完成后开启行牌（供真人与 AI 机器人共用）
*/
func (roomPlayManager *RoomPlayManager) ExecuteDingQue(
	room *model.RoomModel,
	seatIdx int32,
	suit clientpb.TileSuit,
) clientpb.ErrorCode {
	game := room.Game
	if game == nil || game.Phase != clientpb.RoomPhase_ROOM_PHASE_DING_QUE {
		return clientpb.ErrorCode_ROOM_STATE_INVALID
	}
	if !util.IsValidDingQueSuit(suit) {
		return clientpb.ErrorCode_ROOM_DING_QUE_INVALID
	}
	gs := game.Seats[seatIdx]
	if gs.DingQueSuit != clientpb.TileSuit_TILE_SUIT_UNSET {
		return clientpb.ErrorCode_ROOM_DING_QUE_INVALID
	}

	gs.DingQueSuit = suit
	game.DingQueDoneCount++

	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DING_QUE_NOTIFY_PUSH, &clientpb.RoomDingQueNotifyPush{
		PlayerId:  room.Seats[seatIdx].PlayerID,
		SeatIndex: seatIdx,
	}, define.MahjongSeatNone)

	if game.DingQueDoneCount >= 4 {
		// 1. 公开四家定缺花色并固化本局录像回放初始盘面快照
		suits := make([]clientpb.TileSuit, 4)
		dbSuits := make([]int32, 4)
		dbSeatHolds := make([][]int32, 4)
		for i := 0; i < 4; i++ {
			suits[i] = game.Seats[i].DingQueSuit
			dbSuits[i] = int32(game.Seats[i].DingQueSuit)
			dbSeatHolds[i] = util.CopySortedTiles(game.Seats[i].Holds)
		}
		game.BaseInfoSnapshot = mahjong.GameReplayBaseInfo{
			GameType:      room.Conf.GameType,
			ButtonSeat:    game.ButtonSeat,
			HuanPaiMethod: int32(game.HuanPaiMethod),
			DingQueSuits:  dbSuits,
			SeatHolds:     dbSeatHolds,
		}

		game.Phase = clientpb.RoomPhase_ROOM_PHASE_PLAYING
		roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DING_QUE_FINISH_PUSH, &clientpb.RoomDingQueFinishPush{
			Suits: suits,
		}, define.MahjongSeatNone)
		roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_PLAYING_PUSH, &clientpb.RoomPlayingPush{}, define.MahjongSeatNone)

		// 2. 为闲家预算起手听牌表（支持地胡判定），为庄家检测起手天胡/暗杠并开启首轮出牌
		for i := int32(0); i < 4; i++ {
			if i != game.ButtonSeat {
				util.CheckCanTingPai(game.Seats[i])
			}
		}
		buttonSeat := game.Seats[game.ButtonSeat]
		buttonSeat.CanChuPai = true
		roomPlayManager.checkSelfTurnOperations(room, game, buttonSeat, true)
		roomPlayManager.broadcastTurn(room, game)
	}
	return clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: HandleChuPai 处理玩家出牌请求
*/
func (roomPlayManager *RoomPlayManager) HandleChuPai(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomChuPaiAsk,
) (*rpcpb.RoomChuPaiAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Game == nil || room.Game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomChuPaiAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomChuPaiAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	errCode := roomPlayManager.ExecuteChuPai(roomActor, seatIdx, ask.GetTile())
	return &rpcpb.RoomChuPaiAnswer{ErrorCode: int32(errCode)}, nil
}

/*
功能: ExecuteChuPai 执行单座位出牌校验、广播、记录录像并检测他家碰/杠/胡操作（供真人与 AI 机器人共用）
*/
func (roomPlayManager *RoomPlayManager) ExecuteChuPai(
	roomActor *roomactor.RoomActor,
	seatIdx int32,
	tile int32,
) clientpb.ErrorCode {
	room := roomActor.State.Room
	game := room.Game
	if game == nil || game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return clientpb.ErrorCode_ROOM_STATE_INVALID
	}
	if game.TurnSeat != seatIdx {
		return clientpb.ErrorCode_ROOM_NOT_YOUR_TURN
	}
	gs := game.Seats[seatIdx]
	if !gs.CanChuPai {
		return clientpb.ErrorCode_ROOM_NOT_YOUR_TURN
	}
	if !util.IsValidTile(tile) || gs.CountMap[tile] <= 0 {
		return clientpb.ErrorCode_ROOM_INVALID_TILE
	}
	// 严格校验定缺优先打缺规则：手中仍有缺门牌时禁止打出非缺门牌
	if util.HasSuitInHolds(gs.Holds, gs.DingQueSuit) && util.TileSuit(tile) != gs.DingQueSuit {
		return clientpb.ErrorCode_ROOM_MUST_DISCARD_QUE_FIRST
	}

	// 1. 从手牌移除并更新轮次上下文
	clearAllSeatOptions(game)
	util.RemoveTileFromSeat(gs, tile)
	gs.CanChuPai = false
	gs.HasActedFirst = true
	game.LastChuPai = tile
	game.LastChuSeat = seatIdx
	game.Yipaoduoxiang = 0
	recordReplayAction(game, seatIdx, clientpb.ReplayActionType_REPLAY_ACTION_CHU_PAI, tile)

	// 出牌后重新计算自己最新的听牌映射表
	util.CheckCanTingPai(gs)

	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_CHU_PAI_NOTIFY_PUSH, &clientpb.RoomChuPaiNotifyPush{
		PlayerId:  room.Seats[seatIdx].PlayerID,
		SeatIndex: seatIdx,
		Tile:      tile,
	}, define.MahjongSeatNone)

	// 2. 检测其他 3 位玩家是否可碰 / 可点杠 / 可接炮胡
	isXlch := room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH)
	hasAnyOp := false
	for i := int32(0); i < 4; i++ {
		if i == seatIdx {
			continue
		}
		other := game.Seats[i]
		// 血战到底已胡玩家退出牌局；血流成河已胡玩家只能继续胡牌不可碰/点杠
		if other.Hued && !isXlch {
			continue
		}
		if !other.Hued {
			checkCanPeng(other, tile)
			checkCanDianGang(game, other, tile)
		}
		if checkCanHuOnDiscard(room, game, other, tile) {
			hasAnyOp = true
		}
		if other.CanPeng || other.CanGang || other.CanHu {
			hasAnyOp = true
			roomPlayManager.sendSeatOperations(room, game, other, tile)
		}
	}

	// 3. 若无人可操作，则牌立即落入弃牌河并轮转下家摸牌
	if !hasAnyOp {
		roomPlayManager.finishDiscardToFoldsAndAdvance(roomActor)
	}
	return clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: HandlePeng 处理玩家碰牌请求
*/
func (roomPlayManager *RoomPlayManager) HandlePeng(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomPengAsk,
) (*rpcpb.RoomPengAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Game == nil || room.Game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomPengAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomPengAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	errCode := roomPlayManager.ExecutePeng(room, seatIdx)
	return &rpcpb.RoomPengAnswer{ErrorCode: int32(errCode)}, nil
}

/*
功能: ExecutePeng 执行碰牌（若有他家胡牌优先级更高则需等待或被拦截）
*/
func (roomPlayManager *RoomPlayManager) ExecutePeng(room *model.RoomModel, seatIdx int32) clientpb.ErrorCode {
	game := room.Game
	if game == nil || game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return clientpb.ErrorCode_ROOM_STATE_INVALID
	}
	gs := game.Seats[seatIdx]
	if !gs.CanPeng || game.LastChuPai < 0 {
		return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
	}
	// 胡牌优先级高于碰牌
	for i := int32(0); i < 4; i++ {
		if i != seatIdx && game.Seats[i].CanHu {
			return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
		}
	}

	tile := game.LastChuPai
	if gs.CountMap[tile] < 2 {
		return clientpb.ErrorCode_ROOM_INVALID_TILE
	}
	util.RemoveTileFromSeat(gs, tile)
	util.RemoveTileFromSeat(gs, tile)
	gs.Pengs = append(gs.Pengs, tile)
	gs.HasActedFirst = true
	gs.HasGangThisTurn = false
	gs.GuoHuFan = -1

	clearAllSeatOptions(game)
	game.LastChuPai = define.MahjongTileNone
	game.TurnSeat = seatIdx
	gs.CanChuPai = true
	recordReplayAction(game, seatIdx, clientpb.ReplayActionType_REPLAY_ACTION_PENG, tile)

	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_PENG_NOTIFY_PUSH, &clientpb.RoomPengNotifyPush{
		PlayerId:  room.Seats[seatIdx].PlayerID,
		SeatIndex: seatIdx,
		Tile:      tile,
	}, define.MahjongSeatNone)

	roomPlayManager.broadcastTurn(room, game)
	return clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: HandleGang 处理玩家杠牌请求（暗杠 / 点杠 / 弯杠，弯杠自动检测他家抢杠胡）
*/
func (roomPlayManager *RoomPlayManager) HandleGang(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomGangAsk,
) (*rpcpb.RoomGangAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Game == nil || room.Game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	errCode := roomPlayManager.ExecuteGang(roomActor, seatIdx, ask.GetTile())
	return &rpcpb.RoomGangAnswer{ErrorCode: int32(errCode)}, nil
}

/*
功能: ExecuteGang 执行暗杠/点杠/弯杠，弯杠时优先检测他家抢杠胡
*/
func (roomPlayManager *RoomPlayManager) ExecuteGang(roomActor *roomactor.RoomActor, seatIdx int32, tile int32) clientpb.ErrorCode {
	room := roomActor.State.Room
	game := room.Game
	if game == nil || game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return clientpb.ErrorCode_ROOM_STATE_INVALID
	}
	gs := game.Seats[seatIdx]
	if !gs.CanGang {
		return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
	}
	// 胡牌优先级高于杠牌
	for i := int32(0); i < 4; i++ {
		if i != seatIdx && game.Seats[i].CanHu {
			return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
		}
	}

	// 若未指定具体牌且只有 1 张可杠则自动选中
	if tile < 0 && len(gs.GangTiles) == 1 {
		tile = gs.GangTiles[0]
	}
	found := false
	for _, candidate := range gs.GangTiles {
		if candidate == tile {
			found = true
			break
		}
	}
	if !found {
		return clientpb.ErrorCode_ROOM_INVALID_TILE
	}

	// 判定杠牌类型
	gangType := clientpb.GangType_GANG_TYPE_NONE
	if gs.CountMap[tile] == 4 {
		gangType = clientpb.GangType_GANG_TYPE_AN_GANG
	} else if gs.CountMap[tile] == 3 && game.LastChuPai == tile && game.TurnSeat != seatIdx {
		gangType = clientpb.GangType_GANG_TYPE_DIAN_GANG
	} else if gs.CountMap[tile] == 1 && containsTile(gs.Pengs, tile) {
		gangType = clientpb.GangType_GANG_TYPE_WAN_GANG
	} else {
		return clientpb.ErrorCode_ROOM_INVALID_TILE
	}

	// 广播喊杠提示特效
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_HAN_GANG_NOTIFY_PUSH, &clientpb.RoomHanGangNotifyPush{
		SeatIndex: seatIdx,
	}, define.MahjongSeatNone)

	// 弯杠时检测是否有他家可以抢杠胡
	if gangType == clientpb.GangType_GANG_TYPE_WAN_GANG {
		clearAllSeatOptions(game)
		if roomPlayManager.checkCanQiangGang(room, game, seatIdx, tile) {
			return clientpb.ErrorCode_ERROR_CODE_OK
		}
	}

	roomPlayManager.commitGangAndDraw(roomActor, seatIdx, tile, gangType)
	return clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: commitGangAndDraw 正式落地暗杠/点杠/弯杠、记录刮风下雨算分动作并补摸一张牌
*/
func (roomPlayManager *RoomPlayManager) commitGangAndDraw(
	roomActor *roomactor.RoomActor,
	seatIdx int32,
	tile int32,
	gangType clientpb.GangType,
) {
	room := roomActor.State.Room
	game := room.Game
	gs := game.Seats[seatIdx]
	isXlch := room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH)

	clearAllSeatOptions(game)
	game.QiangGangCtx = nil
	gs.HasActedFirst = true
	gs.HasGangThisTurn = true
	gs.GuoHuFan = -1

	var gangAction *model.RoundActionModel
	switch gangType {
	case clientpb.GangType_GANG_TYPE_AN_GANG:
		for k := 0; k < 4; k++ {
			util.RemoveTileFromSeat(gs, tile)
		}
		gs.AnGangs = append(gs.AnGangs, tile)
		targets := collectGangPayTargets(game, seatIdx, isXlch)
		gangAction = &model.RoundActionModel{
			ActionType: clientpb.RoundActionType_ROUND_ACTION_AN_GANG,
			Targets:    targets,
			Score:      define.AnGangBaseFactor,
		}
		gs.Actions = append(gs.Actions, gangAction)
		gs.LastFangGangSeat = define.MahjongSeatNone

	case clientpb.GangType_GANG_TYPE_DIAN_GANG:
		for k := 0; k < 3; k++ {
			util.RemoveTileFromSeat(gs, tile)
		}
		gs.DianGangs = append(gs.DianGangs, tile)
		fromSeat := game.LastChuSeat
		gangAction = &model.RoundActionModel{
			ActionType: clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG,
			Targets:    []int32{fromSeat},
			Score:      define.DianGangBaseFactor,
		}
		gs.Actions = append(gs.Actions, gangAction)
		if fromSeat >= 0 && fromSeat < 4 {
			game.Seats[fromSeat].Actions = append(game.Seats[fromSeat].Actions, &model.RoundActionModel{
				ActionType: clientpb.RoundActionType_ROUND_ACTION_FANG_GANG,
				Targets:    []int32{seatIdx},
				Score:      define.DianGangBaseFactor,
			})
		}
		gs.LastFangGangSeat = fromSeat

	case clientpb.GangType_GANG_TYPE_WAN_GANG:
		util.RemoveTileFromSeat(gs, tile)
		gs.Pengs = removeTileOnceFromSlice(gs.Pengs, tile)
		gs.WanGangs = append(gs.WanGangs, tile)
		targets := collectGangPayTargets(game, seatIdx, isXlch)
		gangAction = &model.RoundActionModel{
			ActionType: clientpb.RoundActionType_ROUND_ACTION_WAN_GANG,
			Targets:    targets,
			Score:      define.WanGangBaseFactor,
		}
		gs.Actions = append(gs.Actions, gangAction)
		gs.LastFangGangSeat = define.MahjongSeatNone
	}

	gs.LastGangAction = gangAction
	game.LastChuPai = define.MahjongTileNone
	game.TurnSeat = seatIdx
	recordReplayAction(game, seatIdx, clientpb.ReplayActionType_REPLAY_ACTION_GANG, tile)

	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GANG_NOTIFY_PUSH, &clientpb.RoomGangNotifyPush{
		PlayerId:  room.Seats[seatIdx].PlayerID,
		SeatIndex: seatIdx,
		Tile:      tile,
		GangType:  gangType,
	}, define.MahjongSeatNone)

	// 杠后更新听牌表并立即补摸一张牌
	util.CheckCanTingPai(gs)
	roomPlayManager.doUserMoPai(roomActor, seatIdx)
}

/*
功能: HandleHu 处理玩家胡牌请求（自摸 / 接炮 / 杠上花 / 点杠花 / 杠上炮+呼叫转移 / 抢杠胡 / 血战3家胡结束 / 血流继续摸打）
*/
func (roomPlayManager *RoomPlayManager) HandleHu(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomHuAsk,
) (*rpcpb.RoomHuAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Game == nil || room.Game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomHuAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomHuAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	errCode := roomPlayManager.ExecuteHu(roomActor, seatIdx)
	return &rpcpb.RoomHuAnswer{ErrorCode: int32(errCode)}, nil
}

/*
功能: ExecuteHu 执行胡牌判定、算分动作挂入、一炮多响协调与牌局结束/流转判定
*/
func (roomPlayManager *RoomPlayManager) ExecuteHu(roomActor *roomactor.RoomActor, seatIdx int32) clientpb.ErrorCode {
	room := roomActor.State.Room
	game := room.Game
	if game == nil || game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return clientpb.ErrorCode_ROOM_STATE_INVALID
	}
	gs := game.Seats[seatIdx]
	if !gs.CanHu {
		return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
	}

	isXlch := room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH)
	isQiangGang := game.QiangGangCtx != nil && game.QiangGangCtx.IsValid
	isZimo := !isQiangGang && game.TurnSeat == seatIdx

	var huTile int32
	fromSeat := int32(define.MahjongSeatNone)

	if isQiangGang {
		huTile = game.QiangGangCtx.Tile
		fromSeat = game.QiangGangCtx.TurnSeat
	} else if isZimo {
		if len(gs.Holds) == 0 {
			return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
		}
		huTile = gs.Holds[len(gs.Holds)-1]
	} else {
		huTile = game.LastChuPai
		fromSeat = game.LastChuSeat
	}

	tingInfo, exists := gs.TingMap[huTile]
	if !exists && isZimo {
		// 自摸时需临时摘除刚摸起的那张牌核验 tingInfo
		util.RemoveTileFromSeat(gs, huTile)
		util.CheckCanTingPai(gs)
		tingInfo, exists = gs.TingMap[huTile]
		util.AddTileToSeat(gs, huTile)
	}
	if !exists {
		return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
	}

	// 1. 标记胡牌状态并关闭本人当前操作权
	gs.CanHu = false
	gs.CanPeng = false
	gs.CanGang = false
	gs.GangTiles = nil
	gs.CanChuPai = false
	gs.Hued = true
	gs.IsZimo = isZimo

	isHaiDi := game.CurrentIndex >= int32(len(game.Mahjongs))
	isTianHu := isZimo && seatIdx == game.ButtonSeat && !gs.HasActedFirst
	isDiHu := !isZimo && !gs.HasActedFirst && fromSeat == game.ButtonSeat && len(game.Seats[game.ButtonSeat].Folds) == 0

	// 确定胡牌动作类型与呼叫转移（杠上炮转雨）
	actionType := clientpb.RoundActionType_ROUND_ACTION_JIE_PAO
	isGangHu := false
	actualIsZimo := isZimo

	if isQiangGang {
		actionType = clientpb.RoundActionType_ROUND_ACTION_QIANG_GANG_HU
		gs.IsQiangGangHu = true
	} else if isZimo {
		if gs.HasGangThisTurn {
			isGangHu = true
			if gs.LastFangGangSeat >= 0 && room.Conf.DianGangHuaRule == define.DianGangHuaAsPao {
				actionType = clientpb.RoundActionType_ROUND_ACTION_DIAN_GANG_HUA
				actualIsZimo = false
				fromSeat = gs.LastFangGangSeat
			} else {
				actionType = clientpb.RoundActionType_ROUND_ACTION_GANG_HUA
			}
		} else {
			actionType = clientpb.RoundActionType_ROUND_ACTION_ZI_MO
		}
	} else if fromSeat >= 0 && game.Seats[fromSeat].HasGangThisTurn {
		actionType = clientpb.RoundActionType_ROUND_ACTION_GANG_PAO_HU
		isGangHu = true
		// 杠上炮触发呼叫转移（转雨）：将放炮者刚刚的杠分转给胡牌者
		if refGang := game.Seats[fromSeat].LastGangAction; refGang != nil {
			refGang.StateNop = true
			gs.Actions = append(gs.Actions, &model.RoundActionModel{
				ActionType: clientpb.RoundActionType_ROUND_ACTION_ZHUAN_YU,
				OwnerSeat:  fromSeat,
				RefAction:  refGang,
			})
		}
	}

	// 2. 记录胡牌明细（血战挂 Actions，血流追加 HuInfoList 并支持多次胡牌）
	if isXlch {
		if isZimo {
			// 血流自摸后移除刚摸的胡牌保持 13 张听牌结构以便下轮继续摸打
			util.RemoveTileFromSeat(gs, huTile)
		}
		gs.HuInfoList = append(gs.HuInfoList, mahjong.HuDetailRecord{
			Tile:       huTile,
			IsHuPai:    true,
			IsZimo:     actualIsZimo,
			TargetSeat: fromSeat,
			Pattern:    int32(tingInfo.Pattern),
			ActionType: int32(actionType),
			Fan:        tingInfo.Fan,
			NumOfGen:   util.CountGen(gs),
			IsHaiDiHu:  isHaiDi,
			IsTianHu:   isTianHu,
			IsDiHu:     isDiHu,
		})
		if !actualIsZimo && fromSeat >= 0 && fromSeat < 4 {
			game.Seats[fromSeat].HuInfoList = append(game.Seats[fromSeat].HuInfoList, mahjong.HuDetailRecord{
				Tile:       huTile,
				IsHuPai:    false,
				IsZimo:     false,
				TargetSeat: seatIdx,
			})
		}
	} else {
		if !isZimo {
			util.AddTileToSeat(gs, huTile)
		}
		gs.Pattern = tingInfo.Pattern
		gs.Fan = tingInfo.Fan
		gs.IsHaiDiHu = isHaiDi
		gs.IsTianHu = isTianHu
		gs.IsDiHu = isDiHu
		gs.IsGangHu = isGangHu

		var payTargets []int32
		if actualIsZimo {
			for i := int32(0); i < 4; i++ {
				if i != seatIdx && !game.Seats[i].Hued {
					payTargets = append(payTargets, i)
				}
			}
		} else if fromSeat >= 0 {
			payTargets = []int32{fromSeat}
		}
		gs.Actions = append(gs.Actions, &model.RoundActionModel{
			ActionType: actionType,
			Targets:    payTargets,
			IsZimo:     actualIsZimo,
		})
	}

	// 3. 更新首位胡牌者与一炮多响庄家归属规则
	game.Yipaoduoxiang++
	game.LastHuSeat = seatIdx
	if game.FirstHuSeat == define.MahjongSeatNone {
		game.FirstHuSeat = seatIdx
	} else if game.Yipaoduoxiang > 1 && fromSeat >= 0 {
		game.FirstHuSeat = fromSeat
	}

	replayAct := clientpb.ReplayActionType_REPLAY_ACTION_HU
	if isZimo {
		replayAct = clientpb.ReplayActionType_REPLAY_ACTION_ZI_MO
	}
	recordReplayAction(game, seatIdx, replayAct, huTile)

	// 广播胡牌事件
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_HU_PUSH, &clientpb.RoomHuPush{
		SeatIndex: seatIdx,
		HuTile:    huTile,
		IsZimo:    actualIsZimo,
		FromSeat:  fromSeat,
	}, define.MahjongSeatNone)

	// 4. 若抢杠被胡，需要从弯杠者的手牌移除那张牌
	if isQiangGang && game.QiangGangCtx != nil {
		util.RemoveTileFromSeat(game.Seats[game.QiangGangCtx.TurnSeat], huTile)
	}

	// 5. 若仍有其他玩家也在等待对同一张牌执行胡牌（一炮多响），暂不推进轮次
	if hasAnyOtherSeatCanHu(game, seatIdx) {
		return clientpb.ErrorCode_ERROR_CODE_OK
	}

	// 6. 全员胡牌表态完毕，清理本轮残留操作并检查血战是否已有 3 家胡牌结束
	clearAllSeatOptions(game)
	game.QiangGangCtx = nil
	game.LastChuPai = define.MahjongTileNone

	if !isXlch && countHuedSeats(game) >= 3 {
		roomPlayManager.roomSettlementManager.DoRoundOver(roomActor, false)
		return clientpb.ErrorCode_ERROR_CODE_OK
	}

	// 7. 轮转至胡牌者的下一位活跃玩家摸牌
	nextSeat := findNextActiveSeat(room, game, seatIdx)
	if nextSeat == define.MahjongSeatNone {
		roomPlayManager.roomSettlementManager.DoRoundOver(roomActor, false)
		return clientpb.ErrorCode_ERROR_CODE_OK
	}
	roomPlayManager.doUserMoPai(roomActor, nextSeat)
	return clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: HandleGuo 处理玩家过牌（放弃碰/杠/胡，触发过胡拦截记录并按优先级流转）
*/
func (roomPlayManager *RoomPlayManager) HandleGuo(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomGuoAsk,
) (*rpcpb.RoomGuoAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Game == nil || room.Game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomGuoAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomGuoAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	errCode := roomPlayManager.ExecuteGuo(roomActor, seatIdx)
	return &rpcpb.RoomGuoAnswer{ErrorCode: int32(errCode)}, nil
}

/*
功能: ExecuteGuo 执行单座位放弃操作并驱动后续状态流转（供真人与 AI 机器人共用）
*/
func (roomPlayManager *RoomPlayManager) ExecuteGuo(roomActor *roomactor.RoomActor, seatIdx int32) clientpb.ErrorCode {
	room := roomActor.State.Room
	game := room.Game
	if game == nil || game.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return clientpb.ErrorCode_ROOM_STATE_INVALID
	}
	gs := game.Seats[seatIdx]
	if !gs.CanPeng && !gs.CanGang && !gs.CanHu {
		return clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE
	}

	// 若放弃的是点炮胡牌，记录过胡拦截状态并推送过胡提示
	if gs.CanHu && game.TurnSeat != seatIdx {
		gs.GuoHuFan = 0
		roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_GUO_HU_PUSH, &clientpb.RoomGuoHuPush{
			Message: "过胡",
		})
	}

	gs.CanPeng = false
	gs.CanGang = false
	gs.GangTiles = nil
	gs.CanHu = false

	roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_GUO_RESULT_PUSH, &clientpb.RoomGuoResultPush{})

	// 1. 若是自己回合内放弃自摸/暗杠/弯杠，则继续轮到自己出牌（血流已胡状态下自动打掉刚摸起的那张牌）
	if game.TurnSeat == seatIdx && game.LastChuPai == define.MahjongTileNone && game.QiangGangCtx == nil {
		if room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH) && gs.Hued && len(gs.Holds) > 0 {
			lastTile := gs.Holds[len(gs.Holds)-1]
			gs.CanChuPai = true
			roomPlayManager.ExecuteChuPai(roomActor, seatIdx, lastTile)
			return clientpb.ErrorCode_ERROR_CODE_OK
		}
		gs.CanChuPai = true
		return clientpb.ErrorCode_ERROR_CODE_OK
	}

	// 2. 若仍有其他玩家待表态则继续等待
	if hasAnySeatWithOperations(game) {
		return clientpb.ErrorCode_ERROR_CODE_OK
	}

	// 3. 若此前已经有一家胡过牌（一炮多响中余下玩家选了过），直接推进轮次
	if game.Yipaoduoxiang > 0 {
		lastHu := game.LastHuSeat
		game.QiangGangCtx = nil
		game.LastChuPai = define.MahjongTileNone
		if room.Conf.GameType != int32(clientpb.GameType_GAME_TYPE_XLCH) && countHuedSeats(game) >= 3 {
			roomPlayManager.roomSettlementManager.DoRoundOver(roomActor, false)
			return clientpb.ErrorCode_ERROR_CODE_OK
		}
		nextSeat := findNextActiveSeat(room, game, lastHu)
		if nextSeat == define.MahjongSeatNone {
			roomPlayManager.roomSettlementManager.DoRoundOver(roomActor, false)
			return clientpb.ErrorCode_ERROR_CODE_OK
		}
		roomPlayManager.doUserMoPai(roomActor, nextSeat)
		return clientpb.ErrorCode_ERROR_CODE_OK
	}

	// 4. 若是抢杠胡全部放弃，正式落地原弯杠并补牌
	if game.QiangGangCtx != nil && game.QiangGangCtx.IsValid {
		turnSeat := game.QiangGangCtx.TurnSeat
		tile := game.QiangGangCtx.Tile
		game.QiangGangCtx = nil
		roomPlayManager.commitGangAndDraw(roomActor, turnSeat, tile, clientpb.GangType_GANG_TYPE_WAN_GANG)
		return clientpb.ErrorCode_ERROR_CODE_OK
	}

	// 5. 所有他家均放弃碰/点杠/胡：牌落入出牌者弃牌河并轮转下家摸牌
	roomPlayManager.finishDiscardToFoldsAndAdvance(roomActor)
	return clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: finishDiscardToFoldsAndAdvance 将当前打出牌归入弃牌河并推进至下一位活跃玩家摸牌
*/
func (roomPlayManager *RoomPlayManager) finishDiscardToFoldsAndAdvance(roomActor *roomactor.RoomActor) {
	room := roomActor.State.Room
	game := room.Game
	if game == nil {
		return
	}
	chuSeat := game.LastChuSeat
	chuPai := game.LastChuPai
	if chuSeat >= 0 && chuSeat < 4 && chuPai >= 0 {
		game.Seats[chuSeat].Folds = append(game.Seats[chuSeat].Folds, chuPai)
		game.Seats[chuSeat].HasGangThisTurn = false
		roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GUO_NOTIFY_PUSH, &clientpb.RoomGuoNotifyPush{
			PlayerId:  room.Seats[chuSeat].PlayerID,
			SeatIndex: chuSeat,
			Tile:      chuPai,
		}, define.MahjongSeatNone)
	}
	game.LastChuPai = define.MahjongTileNone

	nextSeat := findNextActiveSeat(room, game, chuSeat)
	if nextSeat == define.MahjongSeatNone {
		roomPlayManager.roomSettlementManager.DoRoundOver(roomActor, false)
		return
	}
	roomPlayManager.doUserMoPai(roomActor, nextSeat)
}

/*
功能: doUserMoPai 为目标座位从牌墙摸一张牌（牌墙摸空直接流局结算），检测自摸/暗杠/弯杠并开启出牌权
*/
func (roomPlayManager *RoomPlayManager) doUserMoPai(roomActor *roomactor.RoomActor, seatIdx int32) {
	room := roomActor.State.Room
	game := room.Game
	if game == nil {
		return
	}
	tile := drawTileFromWall(game, seatIdx)
	if tile == define.MahjongTileNone {
		roomPlayManager.roomSettlementManager.DoRoundOver(roomActor, false)
		return
	}

	gs := game.Seats[seatIdx]
	gs.GuoHuFan = -1
	gs.CanChuPai = true
	game.TurnSeat = seatIdx
	game.LastChuPai = define.MahjongTileNone
	recordReplayAction(game, seatIdx, clientpb.ReplayActionType_REPLAY_ACTION_MO_PAI, tile)

	roomPlayManager.broadcastRemainCount(room, game)
	roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_MO_PAI_PUSH, &clientpb.RoomMoPaiPush{
		Tile: tile,
	})
	roomPlayManager.broadcastTurn(room, game)

	hasSelfOp := roomPlayManager.checkSelfTurnOperations(room, game, gs, false)
	// 血流成河已胡状态下若摸起的新牌无法自摸或暗杠/弯杠，则自动打出该牌保持听牌态
	if room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH) && gs.Hued && !hasSelfOp {
		roomPlayManager.ExecuteChuPai(roomActor, seatIdx, tile)
	}
}

/*
功能: checkSelfTurnOperations 检测轮到自己摸牌后的可执行操作（自摸胡 / 暗杠 / 弯杠）
*/
func (roomPlayManager *RoomPlayManager) checkSelfTurnOperations(
	room *model.RoomModel,
	game *model.RoundGameModel,
	gs *model.RoundSeatModel,
	isFirstButtonTurn bool,
) bool {
	if len(gs.Holds) == 0 {
		return false
	}
	drawnTile := gs.Holds[len(gs.Holds)-1]

	// 1. 检测自摸胡（临时摘除刚摸牌核验听牌表；庄家起手 14 张同样适用）
	util.RemoveTileFromSeat(gs, drawnTile)
	util.CheckCanTingPai(gs)
	if _, canHu := gs.TingMap[drawnTile]; canHu && util.TileSuit(drawnTile) != gs.DingQueSuit {
		gs.CanHu = true
	}
	util.AddTileToSeat(gs, drawnTile)

	// 2. 检测暗杠与弯杠（牌墙须还有余牌；血流已胡状态下仅允许不影响听牌结构的杠，这里简化保留暗杠/弯杠检测）
	if game.CurrentIndex < int32(len(game.Mahjongs)) {
		checkCanAnGang(gs)
		if !isFirstButtonTurn {
			checkCanWanGang(gs)
		}
	}

	if gs.CanHu || gs.CanGang {
		roomPlayManager.sendSeatOperations(room, game, gs, drawnTile)
		return true
	}
	return false
}

/*
功能: checkCanQiangGang 弯杠时检测其他玩家是否可抢杠胡
*/
func (roomPlayManager *RoomPlayManager) checkCanQiangGang(
	room *model.RoomModel,
	game *model.RoundGameModel,
	turnSeat int32,
	tile int32,
) bool {
	isXlch := room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH)
	hasHu := false
	for i := int32(0); i < 4; i++ {
		if i == turnSeat {
			continue
		}
		other := game.Seats[i]
		if other.Hued && !isXlch {
			continue
		}
		if checkCanHuOnDiscard(room, game, other, tile) {
			hasHu = true
			roomPlayManager.sendSeatOperations(room, game, other, tile)
		}
	}
	if hasHu {
		game.QiangGangCtx = &model.QiangGangCtxModel{
			TurnSeat: turnSeat,
			Tile:     tile,
			IsValid:  true,
		}
	}
	return hasHu
}

/*
功能: sendSeatOperations 向拥有碰/杠/胡操作权的座位下发 RoomActionPush
*/
func (roomPlayManager *RoomPlayManager) sendSeatOperations(
	room *model.RoomModel,
	game *model.RoundGameModel,
	seat *model.RoundSeatModel,
	targetTile int32,
) {
	actionPush := roomPlayManager.roomProtoManager.BuildActionPushProto(game, seat, targetTile)
	if actionPush != nil {
		roomPlayManager.roomPushManager.SendToSeat(room, seat.SeatIndex, clientpb.MsgId_ROOM_ACTION_PUSH, actionPush)
	}
}

/*
功能: broadcastRemainCount 广播牌墙剩余张数
*/
func (roomPlayManager *RoomPlayManager) broadcastRemainCount(room *model.RoomModel, game *model.RoundGameModel) {
	remain := int32(len(game.Mahjongs)) - game.CurrentIndex
	if remain < 0 {
		remain = 0
	}
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_MJ_COUNT_PUSH, &clientpb.RoomMjCountPush{
		RemainCount: remain,
	}, define.MahjongSeatNone)
}

/*
功能: broadcastTurn 广播当前轮到出牌的座位号与视觉倒计时秒数
*/
func (roomPlayManager *RoomPlayManager) broadcastTurn(room *model.RoomModel, game *model.RoundGameModel) {
	countdown := config.Global().TurnCountdownSec
	if countdown <= 0 {
		countdown = 15
	}
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_TURN_PUSH, &clientpb.RoomTurnPush{
		TurnPlayerId: room.Seats[game.TurnSeat].PlayerID,
		TurnSeat:     game.TurnSeat,
		CountdownSec: countdown,
	}, define.MahjongSeatNone)
}

// ==================== 纯牌桌辅助函数 ====================

func drawTileFromWall(game *model.RoundGameModel, seatIdx int32) int32 {
	if int(game.CurrentIndex) >= len(game.Mahjongs) {
		return define.MahjongTileNone
	}
	tile := game.Mahjongs[game.CurrentIndex]
	game.CurrentIndex++
	util.AddTileToSeat(game.Seats[seatIdx], tile)
	return tile
}

func checkCanPeng(seat *model.RoundSeatModel, targetTile int32) {
	if util.TileSuit(targetTile) == seat.DingQueSuit {
		return
	}
	if seat.CountMap[targetTile] >= 2 {
		seat.CanPeng = true
	}
}

func checkCanDianGang(game *model.RoundGameModel, seat *model.RoundSeatModel, targetTile int32) {
	if int(game.CurrentIndex) >= len(game.Mahjongs) {
		return
	}
	if util.TileSuit(targetTile) == seat.DingQueSuit {
		return
	}
	if seat.CountMap[targetTile] >= 3 {
		seat.CanGang = true
		seat.GangTiles = append(seat.GangTiles, targetTile)
	}
}

func checkCanAnGang(seat *model.RoundSeatModel) {
	for tile := int32(0); tile < define.MahjongTileTypeNum; tile++ {
		if util.TileSuit(tile) == seat.DingQueSuit {
			continue
		}
		if seat.CountMap[tile] == 4 {
			seat.CanGang = true
			seat.GangTiles = append(seat.GangTiles, tile)
		}
	}
}

func checkCanWanGang(seat *model.RoundSeatModel) {
	for _, pengTile := range seat.Pengs {
		if util.IsValidTile(pengTile) && seat.CountMap[pengTile] == 1 {
			seat.CanGang = true
			seat.GangTiles = append(seat.GangTiles, pengTile)
		}
	}
}

func checkCanHuOnDiscard(room *model.RoomModel, game *model.RoundGameModel, seat *model.RoundSeatModel, targetTile int32) bool {
	if util.TileSuit(targetTile) == seat.DingQueSuit {
		return false
	}
	if seat.GuoHuFan >= 0 {
		return false
	}
	if _, ok := seat.TingMap[targetTile]; ok {
		seat.CanHu = true
		return true
	}
	return false
}

func clearAllSeatOptions(game *model.RoundGameModel) {
	for i := 0; i < 4; i++ {
		s := game.Seats[i]
		s.CanPeng = false
		s.CanGang = false
		s.GangTiles = nil
		s.CanHu = false
	}
}

func hasAnyOtherSeatCanHu(game *model.RoundGameModel, excludeSeat int32) bool {
	for i := int32(0); i < 4; i++ {
		if i != excludeSeat && game.Seats[i].CanHu {
			return true
		}
	}
	return false
}

func hasAnySeatWithOperations(game *model.RoundGameModel) bool {
	for i := 0; i < 4; i++ {
		s := game.Seats[i]
		if s.CanPeng || s.CanGang || s.CanHu {
			return true
		}
	}
	return false
}

func countHuedSeats(game *model.RoundGameModel) int {
	cnt := 0
	for i := 0; i < 4; i++ {
		if game.Seats[i].Hued {
			cnt++
		}
	}
	return cnt
}

func findNextActiveSeat(room *model.RoomModel, game *model.RoundGameModel, currentSeat int32) int32 {
	isXlch := room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH)
	for step := int32(1); step <= 4; step++ {
		next := (currentSeat + step) % 4
		if isXlch || !game.Seats[next].Hued {
			return next
		}
	}
	return define.MahjongSeatNone
}

func collectGangPayTargets(game *model.RoundGameModel, gSeat int32, isXlch bool) []int32 {
	targets := make([]int32, 0, 3)
	for i := int32(0); i < 4; i++ {
		if i == gSeat {
			continue
		}
		if isXlch || !game.Seats[i].Hued {
			targets = append(targets, i)
		}
	}
	return targets
}

func containsTile(tiles []int32, target int32) bool {
	for _, t := range tiles {
		if t == target {
			return true
		}
	}
	return false
}

func removeTileOnceFromSlice(tiles []int32, target int32) []int32 {
	for idx, t := range tiles {
		if t == target {
			return append(tiles[:idx], tiles[idx+1:]...)
		}
	}
	return tiles
}

func recordReplayAction(game *model.RoundGameModel, seatIdx int32, action clientpb.ReplayActionType, tile int32) {
	game.ActionRecords = append(game.ActionRecords, seatIdx, int32(action), tile)
}
