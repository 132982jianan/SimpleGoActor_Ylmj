package mahjong

/*
单次胡牌明细子文档（血战最多 1 条，血流可记录多次连胡）
*/
type HuDetailRecord struct {
	Tile       int32 //胡的牌 ID
	IsHuPai    bool  //true=胡牌方, false=放炮方
	IsZimo     bool  //是否自摸
	TargetSeat int32 //点炮/接炮对象座位号（自摸为 -1）
	Pattern    int32 //clientpb.HuPattern 枚举值
	ActionType int32 //clientpb.RoundActionType 枚举值
	Fan        int32 //封顶后的番数
	NumOfGen   int32 //根数量
	IsHaiDiHu  bool  //是否海底捞月
	IsTianHu   bool  //是否天胡
	IsDiHu     bool  //是否地胡
}
