package config

import "testing"

/*
功能: TestLoadLubanMahjongTables 验证全部 5 张幼麟麻将 Luban 策划表加载与强校验通过
*/
func TestLoadLubanMahjongTables(t *testing.T) {
	configService := NewConfigService("")
	if err := configService.Load(); err != nil {
		t.Fatalf("load mahjong luban tables failed: %v", err)
	}
	globalCfg := Global()
	if globalCfg.InitCoins != 1000 || globalCfg.InitGems != 21 || globalCfg.RoomIdLength != 6 {
		t.Fatalf("unexpected global config: coins=%d gems=%d roomIdLen=%d", globalCfg.InitCoins, globalCfg.InitGems, globalCfg.RoomIdLength)
	}
	tables := Tables()
	if len(tables.TbRoomRuleConfig.GetDataList()) < 2 {
		t.Fatalf("expected at least 2 room rules (xzdd/xlch), got %d", len(tables.TbRoomRuleConfig.GetDataList()))
	}
	if len(tables.TbQuickChatConfig.GetDataList()) != 9 {
		t.Fatalf("expected 9 quick chat entries, got %d", len(tables.TbQuickChatConfig.GetDataList()))
	}
}
