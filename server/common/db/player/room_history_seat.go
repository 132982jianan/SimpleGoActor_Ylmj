package player

/*
大局战绩摘要中的单个座位得分记录
*/
type RoomHistorySeat struct {
	PlayerID int64  //玩家 ID
	Nickname string //玩家昵称
	Score    int32  //大局累计得分
	IsBot    bool   //是否为服务端 AI 调试机器人
}
