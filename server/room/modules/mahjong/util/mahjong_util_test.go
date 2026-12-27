package util

import (
	"testing"

	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: buildTestSeat 构造测试用单座位手牌状态
*/
func buildTestSeat(dingQue clientpb.TileSuit, holds []int32, pengs []int32, anGangs []int32) *model.RoundSeatModel {
	seat := &model.RoundSeatModel{
		DingQueSuit: dingQue,
		Pengs:       pengs,
		AnGangs:     anGangs,
	}
	for _, tile := range holds {
		AddTileToSeat(seat, tile)
	}
	return seat
}

/*
功能: TestCheckCanTingPaiPingHu 验证标准 3N+2 平胡听牌（含打缺未完成拦截）
*/
func TestCheckCanTingPaiPingHu(t *testing.T) {
	// 123筒 + 456筒 + 789筒 + 11条 + 23条 -> 听 1条(9) 与 4条(12)
	seat := buildTestSeat(clientpb.TileSuit_TILE_SUIT_CHARACTER, []int32{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 10, 11}, nil, nil)
	CheckCanTingPai(seat)
	if _, ok := seat.TingMap[9]; !ok {
		t.Fatalf("expected ting 1-bamboo(9), got %+v", seat.TingMap)
	}
	if _, ok := seat.TingMap[12]; !ok {
		t.Fatalf("expected ting 4-bamboo(12), got %+v", seat.TingMap)
	}

	// 若手中含有定缺花色（万字 18），不得下叫
	seatWithQue := buildTestSeat(clientpb.TileSuit_TILE_SUIT_CHARACTER, []int32{0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9, 18, 18}, nil, nil)
	CheckCanTingPai(seatWithQue)
	if len(seatWithQue.TingMap) != 0 {
		t.Fatalf("expected empty tingMap when holding dingque suit, got %+v", seatWithQue.TingMap)
	}
}

/*
功能: TestEvaluateSevenPairsAndJiangSevenPairs 验证七对、龙七对与将七对识别（修复原版赋值与拼写缺陷）
*/
func TestEvaluateSevenPairsAndJiangSevenPairs(t *testing.T) {
	conf := mahjong.RoomConf{BaseScore: 1, MaxFan: 5, JiangDui: true, MenQing: true}

	// 全 2/5/8 组成 6 对 + 1 张单 8万(25)，且含 4 张 2筒(1) -> 听 8万(25) 形成将七对
	seat := buildTestSeat(clientpb.TileSuit_TILE_SUIT_BAMBOO, []int32{1, 1, 1, 1, 4, 4, 7, 7, 19, 19, 22, 22, 25}, nil, nil)
	CheckCanTingPai(seat)
	tingInfo, ok := seat.TingMap[25]
	if !ok || tingInfo.Pattern != clientpb.HuPattern_HU_PATTERN_SEVEN_PAIRS {
		t.Fatalf("expected 7pairs ting on 25, got %+v", seat.TingMap)
	}

	AddTileToSeat(seat, 25)
	eval := EvaluateHuPatternAndFan(seat, conf, tingInfo.Pattern, tingInfo.Fan, false, false, false, false, false, false)
	if eval.Pattern != clientpb.HuPattern_HU_PATTERN_JIANG_7PAIRS {
		t.Fatalf("expected HU_PATTERN_JIANG_7PAIRS, got %v", eval.Pattern)
	}
	// 七对(2) + 将七对(+2) + 门清(+1) = 5番
	if eval.Fan != 5 || eval.CappedFan != 5 {
		t.Fatalf("expected fan=5, got fan=%d capped=%d", eval.Fan, eval.CappedFan)
	}
	if ComputeFanScore(conf.BaseScore, conf.MaxFan, eval.CappedFan) != 32 {
		t.Fatalf("expected score=32, got %d", ComputeFanScore(conf.BaseScore, conf.MaxFan, eval.CappedFan))
	}
}

/*
功能: TestEvaluateQingYiSeDuiDuiAndJinGou 验证清一色+对对胡+金钩胡+根算番
*/
func TestEvaluateQingYiSeDuiDuiAndJinGou(t *testing.T) {
	conf := mahjong.RoomConf{BaseScore: 2, MaxFan: 5, JiangDui: true, MenQing: true}
	// 碰了 1筒(0)、3筒(2)、4筒(3)，暗杠 6筒(5)，手牌单钓 7筒(6)
	seat := buildTestSeat(clientpb.TileSuit_TILE_SUIT_CHARACTER, []int32{6}, []int32{0, 2, 3}, []int32{5})
	CheckCanTingPai(seat)
	tingInfo, ok := seat.TingMap[6]
	if !ok || tingInfo.Pattern != clientpb.HuPattern_HU_PATTERN_DUIDUI {
		t.Fatalf("expected duidui ting on 6, got %+v", seat.TingMap)
	}
	AddTileToSeat(seat, 6)
	eval := EvaluateHuPatternAndFan(seat, conf, tingInfo.Pattern, tingInfo.Fan, true, false, false, false, true, false)
	if !eval.IsQingYiSe || !eval.IsJinGouHu || eval.NumOfGen != 1 {
		t.Fatalf("unexpected flags: %+v", eval)
	}
	// 对对胡(1) + 清一色(2) + 金钩胡(1) + 根(1) + 杠花(1) = 6 -> 封顶 5 番
	if eval.CappedFan != 5 {
		t.Fatalf("expected cappedFan=5, got %d", eval.CappedFan)
	}
}

/*
功能: TestBotDiscardPrefersDingQue 验证 AI 调试机器人优先打出定缺花色牌
*/
func TestBotDiscardPrefersDingQue(t *testing.T) {
	seat := buildTestSeat(clientpb.TileSuit_TILE_SUIT_CHARACTER, []int32{0, 1, 2, 19}, nil, nil)
	discard := ChooseBotDiscardTile(seat)
	if TileSuit(discard) != clientpb.TileSuit_TILE_SUIT_CHARACTER {
		t.Fatalf("expected bot to discard dingque character tile 19, got %d", discard)
	}
}
