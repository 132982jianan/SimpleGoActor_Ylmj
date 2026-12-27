package util

import (
	"simplegoactor/server/common/define"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: ChooseBotDiscardTile 服务端 AI 调试机器人启发式出牌策略（优先打缺门牌 -> 其次打最孤立单张）
*/
func ChooseBotDiscardTile(seat *model.RoundSeatModel) int32 {
	if seat == nil || len(seat.Holds) == 0 {
		return define.MahjongTileNone
	}

	// 1. 严格遵守打缺规则：手中仍有定缺花色牌时优先打出缺门牌
	for _, tile := range seat.Holds {
		if TileSuit(tile) == seat.DingQueSuit {
			return tile
		}
	}

	// 2. 评估每张手牌的孤立程度（分值越低越适合打出：保留对子/刻子/相邻搭子）
	bestTile := seat.Holds[len(seat.Holds)-1]
	bestScore := int(1<<30 - 1)
	for _, tile := range seat.Holds {
		cnt := seat.CountMap[tile]
		score := cnt * 10
		rank := tile % 9
		if rank > 0 && seat.CountMap[tile-1] > 0 {
			score += 6
		}
		if rank < 8 && seat.CountMap[tile+1] > 0 {
			score += 6
		}
		if rank > 1 && seat.CountMap[tile-2] > 0 {
			score += 2
		}
		if rank < 7 && seat.CountMap[tile+2] > 0 {
			score += 2
		}
		// 幺九边张略微降低保留权重
		if rank == 0 || rank == 8 {
			score -= 1
		}
		if score < bestScore {
			bestScore = score
			bestTile = tile
		}
	}
	return bestTile
}
