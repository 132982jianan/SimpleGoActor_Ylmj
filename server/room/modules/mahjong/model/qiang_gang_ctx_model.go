package model

/*
抢杠胡判定上下文（弯杠触发他家抢杠时暂存，待全员表态后决定成杠或被抢胡）
*/
type QiangGangCtxModel struct {
	TurnSeat int32 //发起弯杠的座位号
	Tile     int32 //被抢杠的牌 ID
	IsValid  bool  //是否处于有效等待抢杠表态中
}
