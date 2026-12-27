package util

import (
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: IsSeatTingedOrHued 判断座位是否已胡牌或已下叫听牌
*/
func IsSeatTingedOrHued(seat *model.RoundSeatModel) bool {
	if seat == nil {
		return false
	}
	return seat.Hued || len(seat.TingMap) > 0
}

/*
功能: NeedChaDaJiao 判断流局时是否需要触发查大叫（存在未胡未叫玩家且同时存在已叫玩家）
*/
func NeedChaDaJiao(game *model.RoundGameModel) bool {
	unHuedCount := 0
	unTingedCount := 0
	for i := 0; i < 4; i++ {
		if !game.Seats[i].Hued {
			unHuedCount++
		}
		if !IsSeatTingedOrHued(game.Seats[i]) {
			unTingedCount++
		}
	}
	return unHuedCount >= 2 && unTingedCount > 0 && unTingedCount < 4
}

/*
功能: ApplyChaDaJiaoXzdd 血战到底流局查大叫：为已听未胡玩家挂入查大叫收分动作（向所有未听牌玩家收最大可胡番）
*/
func ApplyChaDaJiaoXzdd(game *model.RoundGameModel, conf mahjong.RoomConf) {
	unTinged := make([]int32, 0, 3)
	for i := int32(0); i < 4; i++ {
		if !IsSeatTingedOrHued(game.Seats[i]) {
			unTinged = append(unTinged, i)
		}
	}
	if len(unTinged) == 0 {
		return
	}
	for i := int32(0); i < 4; i++ {
		gs := game.Seats[i]
		if gs.Hued || len(gs.TingMap) == 0 {
			continue
		}
		bestTile, bestEval := FindMaxFanTing(gs, conf)
		if bestTile >= 0 {
			gs.Pattern = bestEval.Pattern
			gs.Fan = bestEval.Fan
			gs.Actions = append(gs.Actions, &model.RoundActionModel{
				ActionType: clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO,
				Targets:    append([]int32(nil), unTinged...),
			})
		}
	}
}

/*
功能: ApplyChaDaJiaoXlch 血流成河牌墙摸空查大叫：为已听未胡玩家追加查大叫胡牌记录
*/
func ApplyChaDaJiaoXlch(game *model.RoundGameModel, conf mahjong.RoomConf) {
	for i := int32(0); i < 4; i++ {
		gs := game.Seats[i]
		if gs.Hued || len(gs.TingMap) == 0 {
			continue
		}
		bestTile, bestEval := FindMaxFanTing(gs, conf)
		if bestTile >= 0 {
			gs.HuInfoList = append(gs.HuInfoList, mahjong.HuDetailRecord{
				Tile:       bestTile,
				IsHuPai:    true,
				IsZimo:     false,
				TargetSeat: define.MahjongSeatNone,
				Pattern:    int32(bestEval.Pattern),
				ActionType: int32(clientpb.RoundActionType_ROUND_ACTION_CHA_DA_JIAO),
				Fan:        bestEval.CappedFan,
				NumOfGen:   bestEval.NumOfGen,
			})
		}
	}
}
