package db

import "simplegoactor/server/common/db/mahjong"

/*
活跃麻将房间持久化镜像文档（位于 simplegoactor_mj.db_room，房间完结后删除）
*/
type DbRoom struct {
	RoomUUID   string               `bson:"_id"` //房间全局唯一 UUID（"{createSec}{roomId}"）
	RoomID     string               //6 位数字房间号（活跃期间全局唯一）
	RoomNodeID int32                //当前承载该房间 RoomActor 的 Room 节点槽位 ID
	Conf       mahjong.RoomConf     //玩法规则配置
	CostGems   int64                //房主预扣房卡数（未开局解散退还用）
	CostPaid   bool                 //首局是否已开局核销房卡
	NumOfGames int32                //已开局数（0 ~ MaxGames）
	NextButton int32                //下一局庄家座位号（0 ~ 3）
	Seats      []mahjong.DbRoomSeat //固定长度 4 座位摘要
	CreateTime int64                //房间创建时间戳（秒）
	UpdatedAt  int64                //最近更新时间戳（毫秒）
}
