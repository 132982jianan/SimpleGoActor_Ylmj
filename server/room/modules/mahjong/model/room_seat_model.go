package model

/*
房间内固定 4 座位之一的持久化与跨局统计状态
*/
type RoomSeatModel struct {
	SeatIndex   int32  //座位索引（0 ~ 3）
	PlayerID    int64  //玩家 ID（0 空位，负数 AI 调试机器人）
	Nickname    string //玩家昵称
	Sex         int32  //性别（0=未知 1=男 2=女）
	HeadImgURL  string //头像地址
	ClientIP    string //玩家客户端 IP
	GameNodeID  int32  //玩家当前连接的 Game 节点槽位 ID（用于 Room 跨节点回推）
	Score       int32  //整场大局累计总分
	Online      bool   //当前是否在线
	Ready       bool   //当前是否已准备
	IsBot       bool   //是否为服务端 AI 调试机器人
	NumZiMo     int32  //大局累计自摸次数
	NumJiePao   int32  //大局累计接炮次数
	NumDianPao  int32  //大局累计点炮次数
	NumAnGang   int32  //大局累计暗杠次数
	NumMingGang int32  //大局累计明杠次数（点杠+弯杠）
	NumChaJiao  int32  //大局累计被查大叫次数
}
