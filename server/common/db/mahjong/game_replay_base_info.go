package mahjong

/*
小局回放基础盘面信息子文档
*/
type GameReplayBaseInfo struct {
	GameType      int32     //玩法类型（1=血战，2=血流）
	ButtonSeat    int32     //本局庄家座位号（0 ~ 3）
	HuanPaiMethod int32     //换三张交换方向（0=未换，1=对家，2=下家，3=上家）
	DingQueSuits  []int32   //4 家定缺花色（长度 4）
	SeatHolds     [][]int32 //4 家行牌初始起手手牌（长度 4）
}
