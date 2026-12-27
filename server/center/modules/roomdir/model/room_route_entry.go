package model

/*
全局活跃房间号路由条目（由 Center RoomDirectoryActor 独占维护）
*/
type RoomRouteEntry struct {
	RoomID     string //6 位数字房间号
	RoomUUID   string //全局唯一房间 UUID
	RoomNodeID int32  //承载该房间 RoomActor 的独立 Room 节点槽位 ID
	GameType   int32  //玩法类型（1=血战到底，2=血流成河）
	CreatorID  int64  //房主玩家 ID
	CreatedAt  int64  //创建时间戳（毫秒）
}
