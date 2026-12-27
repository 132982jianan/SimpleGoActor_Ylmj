package util

import (
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/xls"
)

/*
功能: ValidateAndNormalizeRoomConf 依据 Luban RoomRuleConfig 校验创房规则选项并回填权威底分/封顶/局数与房卡消耗
*/
func ValidateAndNormalizeRoomConf(rawConf *clientpb.RoomConf, creatorID int64) (*clientpb.RoomConf, int64, bool) {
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
