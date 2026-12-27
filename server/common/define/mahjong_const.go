package define

const (
	MahjongSeatCount    = 4   //麻将每桌固定座位数
	MahjongTotalTiles   = 108 //四川麻将总牌张数（筒条万各36张，无风箭花）
	MahjongTileTypeNum  = 27  //四川麻将牌种数（0~8筒、9~17条、18~26万）
	MahjongSuitTileNum  = 9   //每种花色包含的牌种数（1~9）
	MahjongCopiesPerTile = 4  //每种牌在牌墙中的张数
	MahjongInitDealNum  = 13  //闲家起手牌张数（庄家多摸1张为14张）
	MahjongTileNone     = -1  //无效或空牌占位值
	MahjongSeatNone     = -1  //无效或空座位占位值

	AnGangBaseFactor   = 2 //暗杠基础倍率（向目标各收 2 * baseScore）
	DianGangBaseFactor = 2 //点杠基础倍率（向放杠者收 2 * baseScore）
	WanGangBaseFactor  = 1 //弯杠基础倍率（向目标各收 1 * baseScore）

	ZimoRuleAddBase = 0 //自摸加底
	ZimoRuleAddFan  = 1 //自摸加番
	ZimoRuleNone    = 2 //自摸不加

	DianGangHuaAsPao  = 0 //点杠花当放炮结算
	DianGangHuaAsZimo = 1 //点杠花当自摸结算

	BotPlayerIDBase = -1000 //服务端 AI 调试机器人玩家 ID 基准（-1001 ~ -1004）
)
