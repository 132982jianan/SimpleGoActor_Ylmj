package util

import (
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: CheckCanTingPai 完整复刻四川麻将听牌检测（校验打缺 -> 七对 -> 对对胡 -> 递归 3N+2 平胡）
*/
func CheckCanTingPai(seat *model.RoundSeatModel) {
	seat.TingMap = make(map[int32]model.TingInfoModel)

	// 1. 若手中仍含定缺花色牌，则不能下叫/胡牌
	if HasSuitInHolds(seat.Holds, seat.DingQueSuit) {
		return
	}

	// 2. 检测七对（无碰无杠，手牌恰好 13 张：6 对 + 1 单张）
	if len(seat.Holds) == define.MahjongInitDealNum {
		pairCount := 0
		danPai := int32(define.MahjongTileNone)
		moreThanOneSingle := false
		for tile := int32(0); tile < define.MahjongTileTypeNum; tile++ {
			cnt := seat.CountMap[tile]
			if cnt == 2 || cnt == 3 {
				pairCount++
			} else if cnt == 4 {
				pairCount += 2
			}
			if cnt == 1 || cnt == 3 {
				if danPai >= 0 {
					moreThanOneSingle = true
					break
				}
				danPai = tile
			}
		}
		if !moreThanOneSingle && pairCount == 6 && danPai >= 0 {
			seat.TingMap[danPai] = model.TingInfoModel{
				Pattern: clientpb.HuPattern_HU_PATTERN_SEVEN_PAIRS,
				Fan:     2,
			}
		}
	}

	// 3. 检测对对胡（无吃牌：N 坎 + 1 单张，或 N-1 坎 + 2 对子）
	singleCount := 0
	pairCount := 0
	candidates := make([]int32, 0, 4)
	for tile := int32(0); tile < define.MahjongTileTypeNum; tile++ {
		cnt := seat.CountMap[tile]
		switch cnt {
		case 1:
			singleCount++
			candidates = append(candidates, tile)
		case 2:
			pairCount++
			candidates = append(candidates, tile)
		case 4:
			// 手握 4 张相同牌在四川麻将中无法直接凑成对对胡
			singleCount++
			pairCount += 2
		}
	}
	if (pairCount == 2 && singleCount == 0) || (pairCount == 0 && singleCount == 1) {
		for _, tile := range candidates {
			if _, exists := seat.TingMap[tile]; !exists {
				seat.TingMap[tile] = model.TingInfoModel{
					Pattern: clientpb.HuPattern_HU_PATTERN_DUIDUI,
					Fan:     1,
				}
			}
		}
	}

	// 4. 逐花色尝试插牌判定标准 3N+2 平胡（跳过定缺花色）
	if seat.DingQueSuit != clientpb.TileSuit_TILE_SUIT_DOT {
		checkPingHuRange(seat, 0, 9)
	}
	if seat.DingQueSuit != clientpb.TileSuit_TILE_SUIT_BAMBOO {
		checkPingHuRange(seat, 9, 18)
	}
	if seat.DingQueSuit != clientpb.TileSuit_TILE_SUIT_CHARACTER {
		checkPingHuRange(seat, 18, 27)
	}
}

/*
功能: checkPingHuRange 在指定花色牌区间 [begin, end) 内试插每一张牌检测标准 3N+2 平胡
*/
func checkPingHuRange(seat *model.RoundSeatModel, begin int32, end int32) {
	var workCounts [define.MahjongTileTypeNum]int
	for tile := begin; tile < end; tile++ {
		if _, exists := seat.TingMap[tile]; exists {
			continue
		}
		if seat.CountMap[tile] >= 4 {
			continue
		}
		workCounts = seat.CountMap
		workCounts[tile]++
		if checkCanHuCounts(&workCounts) {
			seat.TingMap[tile] = model.TingInfoModel{
				Pattern: clientpb.HuPattern_HU_PATTERN_NORMAL,
				Fan:     0,
			}
		}
	}
}

/*
功能: checkCanHuCounts 枚举任意张数 >= 2 的牌作将牌，递归校验剩余牌是否满足全 3N 顺子/刻子拆分
*/
func checkCanHuCounts(counts *[define.MahjongTileTypeNum]int) bool {
	for tile := 0; tile < define.MahjongTileTypeNum; tile++ {
		if counts[tile] < 2 {
			continue
		}
		counts[tile] -= 2
		matched := checkMeldRecursive(counts)
		counts[tile] += 2
		if matched {
			return true
		}
	}
	return false
}

/*
功能: checkMeldRecursive 在局部计数表上递归匹配剩余手牌为若干刻子与同花色顺子
*/
func checkMeldRecursive(counts *[define.MahjongTileTypeNum]int) bool {
	selected := -1
	for tile := 0; tile < define.MahjongTileTypeNum; tile++ {
		if counts[tile] > 0 {
			selected = tile
			break
		}
	}
	if selected == -1 {
		return true
	}

	cnt := counts[selected]
	// 优先尝试作为一坎（3 张刻子）
	if cnt >= 3 {
		counts[selected] -= 3
		if checkMeldRecursive(counts) {
			counts[selected] += 3
			return true
		}
		counts[selected] += 3
	}

	// 按最小剩余牌向右匹配顺子 (selected, selected+1, selected+2)，因为 selected 是当前最小非零牌
	rank := selected % 9
	if rank <= 6 && counts[selected+1] > 0 && counts[selected+2] > 0 {
		counts[selected]--
		counts[selected+1]--
		counts[selected+2]--
		ok := checkMeldRecursive(counts)
		counts[selected]++
		counts[selected+1]++
		counts[selected+2]++
		if ok {
			return true
		}
	}
	return false
}
