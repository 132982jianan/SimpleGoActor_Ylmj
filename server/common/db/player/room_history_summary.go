package player

/*
单场大局麻将战绩摘要（嵌入 DbPlayer.History，保留最近 20 场）
*/
type RoomHistorySummary struct {
	RoomUUID   string            //房间全局唯一 UUID
	RoomID     string            //6 位房间号
	GameType   int32             //玩法类型（1=血战到底，2=血流成河）
	TotalGames int32             //实际完成局数
	CreateTime int64             //房间创建时间戳（秒）
	Seats      []RoomHistorySeat //4 座位最终累计得分
}
