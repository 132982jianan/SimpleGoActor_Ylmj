package db

import "simplegoactor/server/common/db/player"

/*
麻将玩家主档文档（位于 simplegoactor_mj.db_player，全服唯一逻辑服）
*/
type DbPlayer struct {
	PlayerID      int64                       `bson:"_id"` //玩家全局唯一数字 ID（100001 起）
	AccountKey    string                      //所属全局账号主键（"{loginType}:{loginName}"）
	LoginType     int32                       //登录类型（1=LoginDebug，2=LoginWx）
	LoginName     string                      //登录账号名
	Nickname      string                      //玩家昵称（UTF-8 原文）
	Sex           int32                       //性别（0=未知 1=男 2=女）
	HeadImgURL    string                      //头像 URL
	Level         int32                       //玩家等级（默认 1）
	Exp           int64                       //玩家经验
	Coins         int64                       //金币数（创角初始 1000）
	Gems          int64                       //房卡/钻石数（创角初始 21）
	ClientIP      string                      //最近登录 IP
	CurrentRoomID string                      //当前所在未结束的 6 位房间号（空闲为空串）
	History       []player.RoomHistorySummary //最近 20 场大局战绩摘要（最新在前）
	CreatedAt     int64                       //创角时间戳（毫秒）
	UpdatedAt     int64                       //最近更新时间戳（毫秒）
}
