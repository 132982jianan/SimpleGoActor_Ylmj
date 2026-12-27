package mahjong

/*
活跃房间持久化文档中的单个座位子文档
*/
type DbRoomSeat struct {
	SeatIndex  int32  //座位号（0 ~ 3）
	PlayerID   int64  //玩家 ID（0 为空位，负数为 AI 机器人）
	Nickname   string //玩家昵称
	Sex        int32  //性别
	HeadImgURL string //头像 URL
	Score      int32  //房间内累计得分
	IsBot      bool   //是否为 AI 调试机器人
}
