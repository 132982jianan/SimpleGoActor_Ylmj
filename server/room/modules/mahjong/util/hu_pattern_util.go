package util

import (
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
胡牌番型与最终番数评估结果
*/
type HuEvaluationResult struct {
	Pattern      clientpb.HuPattern //最终识别牌型（含龙七对、将对、将七对）
	Fan          int32              //未封顶前的总番数
	CappedFan    int32              //按房间 maxFan 封顶后的有效番数
	NumOfGen     int32              //计入番数的根数量
	IsQingYiSe   bool               //是否清一色
	IsMenQing    bool               //是否门清
	IsZhongZhang bool               //是否中张
	IsJinGouHu   bool               //是否金钩胡
}

/*
功能: IsSameSuitSlice 检查一组牌是否全部属于同一花色
*/
func IsSameSuitSlice(suit clientpb.TileSuit, tiles []int32) bool {
	for _, tile := range tiles {
		if TileSuit(tile) != suit {
			return false
		}
	}
	return true
}

/*
功能: IsQingYiSe 判断当前座位全部手牌与碰杠牌是否均为单一花色（清一色 +2 番）
*/
func IsQingYiSe(seat *model.RoundSeatModel) bool {
	if len(seat.Holds) == 0 {
		return false
	}
	suit := TileSuit(seat.Holds[0])
	if !IsValidDingQueSuit(suit) {
		return false
	}
	return IsSameSuitSlice(suit, seat.Holds) &&
		IsSameSuitSlice(suit, seat.Pengs) &&
		IsSameSuitSlice(suit, seat.AnGangs) &&
		IsSameSuitSlice(suit, seat.DianGangs) &&
		IsSameSuitSlice(suit, seat.WanGangs)
}

/*
功能: IsMenQing 判断是否门清（无碰牌、无点杠与弯杠；暗杠不破门清）
*/
func IsMenQing(seat *model.RoundSeatModel) bool {
	return len(seat.Pengs) == 0 && len(seat.DianGangs) == 0 && len(seat.WanGangs) == 0
}

/*
功能: IsZhongZhang 判断是否全副牌不含 1 与 9 幺九牌（中张 +1 番）
*/
func IsZhongZhang(seat *model.RoundSeatModel) bool {
	checkSlice := func(tiles []int32) bool {
		for _, tile := range tiles {
			rank := TileRank(tile)
			if rank == 1 || rank == 9 {
				return false
			}
		}
		return true
	}
	return checkSlice(seat.Holds) &&
		checkSlice(seat.Pengs) &&
		checkSlice(seat.AnGangs) &&
		checkSlice(seat.DianGangs) &&
		checkSlice(seat.WanGangs)
}

/*
功能: IsJiangDui 判断是否全副牌均由 2/5/8 组成（将对/将七对 +2 番）
*/
func IsJiangDui(seat *model.RoundSeatModel) bool {
	checkSlice := func(tiles []int32) bool {
		for _, tile := range tiles {
			rank := TileRank(tile)
			if rank != 2 && rank != 5 && rank != 8 {
				return false
			}
		}
		return true
	}
	return checkSlice(seat.Holds) &&
		checkSlice(seat.Pengs) &&
		checkSlice(seat.AnGangs) &&
		checkSlice(seat.DianGangs) &&
		checkSlice(seat.WanGangs)
}

/*
功能: CountGen 统计根数量（全部明暗弯杠 + 碰牌手中有第4张 + 手牌4张相同）
*/
func CountGen(seat *model.RoundSeatModel) int32 {
	gen := int32(len(seat.DianGangs) + len(seat.WanGangs) + len(seat.AnGangs))
	for _, pengTile := range seat.Pengs {
		if IsValidTile(pengTile) && seat.CountMap[pengTile] == 1 {
			gen++
		}
	}
	for tile := 0; tile < define.MahjongTileTypeNum; tile++ {
		if seat.CountMap[tile] == 4 {
			gen++
		}
	}
	return gen
}

/*
功能: EvaluateHuPatternAndFan 统一评估胡牌番型与番数（修复原版 l7pairs/j7pairs 拼写与赋值缺陷）
*/
func EvaluateHuPatternAndFan(
	seat *model.RoundSeatModel,
	conf mahjong.RoomConf,
	basePattern clientpb.HuPattern,
	baseFan int32,
	isZimo bool,
	isHaiDiHu bool,
	isTianHu bool,
	isDiHu bool,
	isGangHu bool,
	isQiangGangHu bool,
) HuEvaluationResult {
	res := HuEvaluationResult{
		Pattern: basePattern,
		Fan:     baseFan,
	}

	// 1. 清一色 +2 番
	if IsQingYiSe(seat) {
		res.IsQingYiSe = true
		res.Fan += 2
	}

	// 2. 统计根数（龙七对时会消耗 1 根转为龙七对牌型）
	res.NumOfGen = CountGen(seat)

	// 3. 金钩胡（手牌单钓 1 张或胡牌后仅剩 2 张）+1 番
	if len(seat.Holds) == 1 || len(seat.Holds) == 2 {
		res.IsJinGouHu = true
		res.Fan += 1
	}

	// 4. 海底捞月 +1 番
	if isHaiDiHu {
		res.Fan += 1
	}

	// 5. 天地胡（开启开关时：天胡 +3 番，地胡 +2 番）
	if conf.TianDiHu {
		if isTianHu {
			res.Fan += 3
		} else if isDiHu {
			res.Fan += 2
		}
	}

	// 6. 将对 / 龙七对 / 将七对（严格修复原版 == 与 j7paris 缺陷）
	isJiangDuiMatched := false
	if conf.JiangDui {
		if res.Pattern == clientpb.HuPattern_HU_PATTERN_SEVEN_PAIRS {
			if res.NumOfGen > 0 {
				res.NumOfGen--
				res.Pattern = clientpb.HuPattern_HU_PATTERN_LONG_7PAIRS
				isJiangDuiMatched = IsJiangDui(seat)
				if isJiangDuiMatched {
					res.Pattern = clientpb.HuPattern_HU_PATTERN_JIANG_7PAIRS
					res.Fan += 2
				} else {
					res.Fan += 1
				}
			}
		} else if res.Pattern == clientpb.HuPattern_HU_PATTERN_DUIDUI {
			isJiangDuiMatched = IsJiangDui(seat)
			if isJiangDuiMatched {
				res.Pattern = clientpb.HuPattern_HU_PATTERN_JIANG_DUI
				res.Fan += 2
			}
		}
	}

	// 7. 门清与中张（开启开关时：非将对才计中张 +1 番；门清 +1 番）
	if conf.MenQing {
		if !isJiangDuiMatched && IsZhongZhang(seat) {
			res.IsZhongZhang = true
			res.Fan += 1
		}
		if IsMenQing(seat) {
			res.IsMenQing = true
			res.Fan += 1
		}
	}

	// 8. 剩余根、杠上花/炮、抢杠胡、自摸加番
	res.Fan += res.NumOfGen
	if isGangHu {
		res.Fan += 1
	}
	if isQiangGangHu {
		res.Fan += 1
	}
	if isZimo && conf.ZimoRule == define.ZimoRuleAddFan {
		res.Fan += 1
	}

	// 9. 按房间 maxFan 封顶
	res.CappedFan = res.Fan
	if conf.MaxFan > 0 && res.CappedFan > conf.MaxFan {
		res.CappedFan = conf.MaxFan
	}
	return res
}

/*
功能: ComputeFanScore 按 2^min(fan, maxFan) * baseScore 计算番数得分
*/
func ComputeFanScore(baseScore int32, maxFan int32, fan int32) int32 {
	effectiveFan := fan
	if maxFan > 0 && effectiveFan > maxFan {
		effectiveFan = maxFan
	}
	if effectiveFan < 0 {
		effectiveFan = 0
	}
	return (int32(1) << uint32(effectiveFan)) * baseScore
}

/*
功能: FindMaxFanTing 查大叫时计算已听牌玩家在所有可胡牌中能达到的最大番数与牌型
*/
func FindMaxFanTing(seat *model.RoundSeatModel, conf mahjong.RoomConf) (int32, HuEvaluationResult) {
	bestTile := int32(define.MahjongTileNone)
	var bestEval HuEvaluationResult
	bestEval.CappedFan = -1

	for tile, ting := range seat.TingMap {
		AddTileToSeat(seat, tile)
		eval := EvaluateHuPatternAndFan(seat, conf, ting.Pattern, ting.Fan, false, false, false, false, false, false)
		RemoveTileFromSeat(seat, tile)
		if eval.CappedFan > bestEval.CappedFan {
			bestTile = tile
			bestEval = eval
		}
	}
	return bestTile, bestEval
}
