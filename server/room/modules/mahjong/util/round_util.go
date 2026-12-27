package util

import (
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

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
功能: CountHumanPlayers 统计房间内真人玩家数量
*/
func CountHumanPlayers(room *model.RoomModel) int {
	cnt := 0
	for i := 0; i < 4; i++ {
		if room.Seats[i] != nil && room.Seats[i].PlayerID > 0 && !room.Seats[i].IsBot {
			cnt++
		}
	}
	return cnt
}

/*
功能: DrawTileFromWall 从牌墙当前游标摸取一张牌并加入指定座位手牌（牌墙空则返回 -1）
*/
func DrawTileFromWall(game *model.RoundGameModel, seatIdx int32) int32 {
	if int(game.CurrentIndex) >= len(game.Mahjongs) {
		return define.MahjongTileNone
	}
	tile := game.Mahjongs[game.CurrentIndex]
	game.CurrentIndex++
	AddTileToSeat(game.Seats[seatIdx], tile)
	return tile
}

/*
功能: CheckCanPeng 判断指定座位对目标牌是否满足碰牌条件并写入操作标记
*/
func CheckCanPeng(seat *model.RoundSeatModel, targetTile int32) {
	if TileSuit(targetTile) == seat.DingQueSuit {
		return
	}
	if seat.CountMap[targetTile] >= 2 {
		seat.CanPeng = true
	}
}

/*
功能: CheckCanDianGang 判断指定座位对打出的目标牌是否满足点杠条件（牌墙有余牌且非缺门）
*/
func CheckCanDianGang(game *model.RoundGameModel, seat *model.RoundSeatModel, targetTile int32) {
	if int(game.CurrentIndex) >= len(game.Mahjongs) {
		return
	}
	if TileSuit(targetTile) == seat.DingQueSuit {
		return
	}
	if seat.CountMap[targetTile] >= 3 {
		seat.CanGang = true
		seat.GangTiles = append(seat.GangTiles, targetTile)
	}
}

/*
功能: CheckCanAnGang 扫描指定座位手牌是否存在 4 张相同非缺门牌并写入暗杠候选项
*/
func CheckCanAnGang(seat *model.RoundSeatModel) {
	for tile := int32(0); tile < define.MahjongTileTypeNum; tile++ {
		if TileSuit(tile) == seat.DingQueSuit {
			continue
		}
		if seat.CountMap[tile] == 4 {
			seat.CanGang = true
			seat.GangTiles = append(seat.GangTiles, tile)
		}
	}
}

/*
功能: CheckCanWanGang 扫描指定座位已碰牌组与当前手牌是否存在弯杠（巴杠）候选项
*/
func CheckCanWanGang(seat *model.RoundSeatModel) {
	for _, pengTile := range seat.Pengs {
		if IsValidTile(pengTile) && seat.CountMap[pengTile] == 1 {
			seat.CanGang = true
			seat.GangTiles = append(seat.GangTiles, pengTile)
		}
	}
}

/*
功能: CheckCanHuOnDiscard 判断指定座位对他家打出或抢杠牌是否可胡（满足非缺门、未过胡且命中听牌表）
*/
func CheckCanHuOnDiscard(seat *model.RoundSeatModel, targetTile int32) bool {
	if TileSuit(targetTile) == seat.DingQueSuit {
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

/*
功能: ClearAllSeatOptions 清空本小局全部 4 位玩家的待执行碰/杠/胡操作提示
*/
func ClearAllSeatOptions(game *model.RoundGameModel) {
	for i := 0; i < 4; i++ {
		seat := game.Seats[i]
		seat.CanPeng = false
		seat.CanGang = false
		seat.GangTiles = nil
		seat.CanHu = false
	}
}

/*
功能: HasAnyOtherSeatCanHu 判断除指定座位外是否仍有其他座位处于可胡状态（用于一炮多响等待）
*/
func HasAnyOtherSeatCanHu(game *model.RoundGameModel, excludeSeat int32) bool {
	for i := int32(0); i < 4; i++ {
		if i != excludeSeat && game.Seats[i].CanHu {
			return true
		}
	}
	return false
}

/*
功能: HasAnySeatWithOperations 判断场上是否仍有任一座位存在未处理的碰/杠/胡操作
*/
func HasAnySeatWithOperations(game *model.RoundGameModel) bool {
	for i := 0; i < 4; i++ {
		seat := game.Seats[i]
		if seat.CanPeng || seat.CanGang || seat.CanHu {
			return true
		}
	}
	return false
}

/*
功能: CountHuedSeats 统计本小局已胡牌玩家数量
*/
func CountHuedSeats(game *model.RoundGameModel) int {
	cnt := 0
	for i := 0; i < 4; i++ {
		if game.Seats[i].Hued {
			cnt++
		}
	}
	return cnt
}

/*
功能: FindNextActiveSeat 按逆时针顺序查找下一个可执行摸打的活跃座位（血流全员参与，血战跳过已胡）
*/
func FindNextActiveSeat(room *model.RoomModel, game *model.RoundGameModel, currentSeat int32) int32 {
	isXlch := room.Conf.GameType == int32(clientpb.GameType_GAME_TYPE_XLCH)
	for step := int32(1); step <= 4; step++ {
		next := (currentSeat + step) % 4
		if isXlch || !game.Seats[next].Hued {
			return next
		}
	}
	return define.MahjongSeatNone
}

/*
功能: CollectGangPayTargets 收集暗杠/弯杠的扣分对象座位列表（血流向其余 3 家收取，血战向未胡他家收取）
*/
func CollectGangPayTargets(game *model.RoundGameModel, gangSeat int32, isXlch bool) []int32 {
	targets := make([]int32, 0, 3)
	for i := int32(0); i < 4; i++ {
		if i == gangSeat {
			continue
		}
		if isXlch || !game.Seats[i].Hued {
			targets = append(targets, i)
		}
	}
	return targets
}

/*
功能: RecordReplayAction 按 [seatIndex, actionType, tile] 三元组追加录像回放动作日志
*/
func RecordReplayAction(game *model.RoundGameModel, seatIdx int32, action clientpb.ReplayActionType, tile int32) {
	game.ActionRecords = append(game.ActionRecords, seatIdx, int32(action), tile)
}
