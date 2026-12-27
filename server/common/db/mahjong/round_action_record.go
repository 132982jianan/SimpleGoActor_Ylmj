package mahjong

/*
小局单条算分事件子文档（刮风/下雨/转雨/自摸/接炮/查叫等）
*/
type RoundActionRecord struct {
	ActionType int32   //clientpb.RoundActionType 枚举值
	Targets    []int32 //目标座位索引列表
	Score      int32   //单项得分或赔付分
}
