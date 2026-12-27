package mahjong

/*
单小局单座位结算详情子文档
*/
type SeatRoundResult struct {
	SeatIndex    int32               //座位号
	PlayerID     int64               //玩家 ID
	Nickname     string              //昵称
	Holds        []int32             //结算手牌
	Pengs        []int32             //碰牌列表
	AnGangs      []int32             //暗杠列表
	DianGangs    []int32             //点杠列表
	WanGangs     []int32             //弯杠列表
	Score        int32               //本小局净输赢分
	TotalScore   int32               //房间累计总分
	Hued         bool                //是否胡过牌
	Pattern      int32               //主牌型枚举
	Fan          int32               //血战最终番数
	NumOfGen     int32               //根总数
	IsQingYiSe   bool                //是否清一色
	IsMenQing    bool                //是否门清
	IsZhongZhang bool                //是否中张
	IsJinGouHu   bool                //是否金钩胡
	IsHaiDiHu    bool                //是否海底捞月
	IsTianHu     bool                //是否天胡
	IsDiHu       bool                //是否地胡
	IsGangHu     bool                //是否杠上花/杠上炮
	IsQiangGang  bool                //是否抢杠胡
	Actions      []RoundActionRecord //算分明细列表
	HuInfoList   []HuDetailRecord    //血流多次胡牌明细
}
