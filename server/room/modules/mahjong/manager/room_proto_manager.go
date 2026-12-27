package manager

import (
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
麻将房间模型与 Protobuf 视图转换管理器（严格分离数据模型与网络协议组装）
*/
type RoomProtoManager struct {
}

/*
功能: BuildRoomConfProto 将持久层 RoomConf 转换为客户端 Protobuf
*/
func (roomProtoManager *RoomProtoManager) BuildRoomConfProto(conf mahjong.RoomConf) *clientpb.RoomConf {
	return &clientpb.RoomConf{
		GameType:        clientpb.GameType(conf.GameType),
		BaseScoreIndex:  conf.BaseScoreIndex,
		BaseScore:       conf.BaseScore,
		ZimoRule:        conf.ZimoRule,
		DianGangHuaRule: conf.DianGangHuaRule,
		HuanSanZhang:    conf.HuanSanZhang,
		JiangDui:        conf.JiangDui,
		MenQing:         conf.MenQing,
		TianDiHu:        conf.TianDiHu,
		MaxFanIndex:     conf.MaxFanIndex,
		MaxFan:          conf.MaxFan,
		MaxGamesIndex:   conf.MaxGamesIndex,
		MaxGames:        conf.MaxGames,
		CreatorId:       conf.CreatorID,
	}
}

/*
功能: BuildSeatInfoProto 将房间单座位模型转换为客户端 RoomSeatInfo
*/
func (roomProtoManager *RoomProtoManager) BuildSeatInfoProto(seat *model.RoomSeatModel) *clientpb.RoomSeatInfo {
	if seat == nil {
		return &clientpb.RoomSeatInfo{}
	}
	return &clientpb.RoomSeatInfo{
		SeatIndex:  seat.SeatIndex,
		PlayerId:   seat.PlayerID,
		Nickname:   seat.Nickname,
		Sex:        seat.Sex,
		HeadImgUrl: seat.HeadImgURL,
		ClientIp:   seat.ClientIP,
		Score:      seat.Score,
		Online:     seat.Online,
		Ready:      seat.Ready,
		IsBot:      seat.IsBot,
	}
}

/*
功能: BuildRoomSnapshotProto 构造建房/进房/重连统一返回的 RoomSnapshot
*/
func (roomProtoManager *RoomProtoManager) BuildRoomSnapshotProto(room *model.RoomModel) *clientpb.RoomSnapshot {
	seats := make([]*clientpb.RoomSeatInfo, 4)
	for i := 0; i < 4; i++ {
		seats[i] = roomProtoManager.BuildSeatInfoProto(room.Seats[i])
	}
	return &clientpb.RoomSnapshot{
		RoomId:     room.RoomID,
		RoomUuid:   room.RoomUUID,
		Conf:       roomProtoManager.BuildRoomConfProto(room.Conf),
		NumOfGames: room.NumOfGames,
		Seats:      seats,
	}
}

/*
功能: BuildActionPushProto 为指定座位构造碰/杠/胡操作提示推送
*/
func (roomProtoManager *RoomProtoManager) BuildActionPushProto(game *model.RoundGameModel, seat *model.RoundSeatModel, targetTile int32) *clientpb.RoomActionPush {
	if seat == nil || (!seat.CanPeng && !seat.CanGang && !seat.CanHu) {
		return nil
	}
	gangs := make([]int32, len(seat.GangTiles))
	copy(gangs, seat.GangTiles)
	return &clientpb.RoomActionPush{
		SeatIndex:  seat.SeatIndex,
		TargetTile: targetTile,
		CanPeng:    seat.CanPeng,
		CanGang:    seat.CanGang,
		GangTiles:  gangs,
		CanHu:      seat.CanHu,
	}
}

/*
功能: BuildDissolveNoticeProto 构造投票解散进度推送
*/
func (roomProtoManager *RoomProtoManager) BuildDissolveNoticeProto(dissolve *model.DissolveVoteModel) *clientpb.RoomDissolveNoticePush {
	if dissolve == nil {
		return nil
	}
	remainSec := int32((dissolve.EndTimeMs - clock.NowMillis()) / 1000)
	if remainSec < 0 {
		remainSec = 0
	}
	states := make([]bool, 4)
	for i := 0; i < 4; i++ {
		states[i] = dissolve.States[i]
	}
	return &clientpb.RoomDissolveNoticePush{
		RemainSec:     remainSec,
		InitiatorSeat: dissolve.InitiatorSeat,
		States:        states,
	}
}

/*
功能: BuildGameSyncPushProto 为指定重连座位组装全量牌局同步快照 RoomGameSyncPush（隐藏他家手牌明牌）
*/
func (roomProtoManager *RoomProtoManager) BuildGameSyncPushProto(room *model.RoomModel, viewerSeat int32) *clientpb.RoomGameSyncPush {
	if room == nil || room.Game == nil {
		return nil
	}
	game := room.Game
	syncSeats := make([]*clientpb.SyncSeatState, 4)
	for i := int32(0); i < 4; i++ {
		gs := game.Seats[i]
		syncSeat := &clientpb.SyncSeatState{
			SeatIndex:   i,
			HoldsCount:  int32(len(gs.Holds)),
			Folds:       append([]int32(nil), gs.Folds...),
			Pengs:       append([]int32(nil), gs.Pengs...),
			AnGangs:     append([]int32(nil), gs.AnGangs...),
			DianGangs:   append([]int32(nil), gs.DianGangs...),
			WanGangs:    append([]int32(nil), gs.WanGangs...),
			DingQueSuit: gs.DingQueSuit,
			Hued:        gs.Hued,
			IsZimo:      gs.IsZimo,
			HuanPaiDone: gs.HuanDone,
		}
		if i == viewerSeat {
			syncSeat.Holds = append([]int32(nil), gs.Holds...)
			syncSeat.HuanTiles = append([]int32(nil), gs.HuanTiles...)
		}
		// 定缺阶段未全部定缺完成前，隐藏他家定缺花色
		if game.Phase == clientpb.RoomPhase_ROOM_PHASE_DING_QUE && i != viewerSeat {
			syncSeat.DingQueSuit = clientpb.TileSuit_TILE_SUIT_UNSET
		}
		if len(gs.HuInfoList) > 0 {
			syncSeat.HuInfoList = roomProtoManager.BuildHuDetailListProto(gs.HuInfoList)
		}
		syncSeats[i] = syncSeat
	}

	remainCount := int32(len(game.Mahjongs)) - game.CurrentIndex
	if remainCount < 0 {
		remainCount = 0
	}
	syncPush := &clientpb.RoomGameSyncPush{
		Phase:         game.Phase,
		RemainMjCount: remainCount,
		ButtonSeat:    game.ButtonSeat,
		TurnSeat:      game.TurnSeat,
		LastChuPai:    game.LastChuPai,
		LastChuSeat:   game.LastChuSeat,
		HuanPaiMethod: game.HuanPaiMethod,
		Seats:         syncSeats,
	}
	if viewerSeat >= 0 && viewerSeat < 4 {
		targetTile := game.LastChuPai
		if game.TurnSeat == viewerSeat && targetTile == define.MahjongTileNone {
			vs := game.Seats[viewerSeat]
			if len(vs.Holds) > 0 {
				targetTile = vs.Holds[len(vs.Holds)-1]
			}
		}
		syncPush.PendingAction = roomProtoManager.BuildActionPushProto(game, game.Seats[viewerSeat], targetTile)
	}
	if room.Dissolve != nil {
		syncPush.DissolveNotice = roomProtoManager.BuildDissolveNoticeProto(room.Dissolve)
	}
	return syncPush
}

/*
功能: BuildHuDetailListProto 转换胡牌明细列表为 Protobuf
*/
func (roomProtoManager *RoomProtoManager) BuildHuDetailListProto(records []mahjong.HuDetailRecord) []*clientpb.HuDetailInfo {
	result := make([]*clientpb.HuDetailInfo, 0, len(records))
	for _, rec := range records {
		result = append(result, &clientpb.HuDetailInfo{
			Tile:       rec.Tile,
			IsHuPai:    rec.IsHuPai,
			IsZimo:     rec.IsZimo,
			TargetSeat: rec.TargetSeat,
			Pattern:    clientpb.HuPattern(rec.Pattern),
			ActionType: clientpb.RoundActionType(rec.ActionType),
			Fan:        rec.Fan,
			NumOfGen:   rec.NumOfGen,
			IsHaiDiHu:  rec.IsHaiDiHu,
			IsTianHu:   rec.IsTianHu,
			IsDiHu:     rec.IsDiHu,
		})
	}
	return result
}

/*
功能: BuildHistorySummaryProto 构造大局战绩摘要 Protobuf（用于异步回调给 PlayerActor 保存历史）
*/
func (roomProtoManager *RoomProtoManager) BuildHistorySummaryProto(room *model.RoomModel) *clientpb.RoomHistorySummary {
	seats := make([]*clientpb.RoomHistorySeat, 0, 4)
	for i := 0; i < 4; i++ {
		s := room.Seats[i]
		seats = append(seats, &clientpb.RoomHistorySeat{
			PlayerId: s.PlayerID,
			Nickname: s.Nickname,
			Score:    s.Score,
			IsBot:    s.IsBot,
		})
	}
	return &clientpb.RoomHistorySummary{
		RoomUuid:   room.RoomUUID,
		RoomId:     room.RoomID,
		GameType:   clientpb.GameType(room.Conf.GameType),
		TotalGames: room.NumOfGames,
		CreateTime: room.CreateTime,
		Seats:      seats,
	}
}
