package model

/*
中途投票解散上下文
*/
type DissolveVoteModel struct {
	InitiatorSeat int32   //发起解散的座位号
	EndTimeMs     int64   //超时自动同意截止时间戳（毫秒）
	States        [4]bool //4 座位同意状态（true=已同意）
}
