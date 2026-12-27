package actor

import "simplegoactor/server/center/modules/roomdir/model"

/*
RoomDirectoryActor 独占内存状态（零互斥锁）
*/
type RoomDirectoryActorState struct {
	Loaded          bool                              //是否已从 MongoDB db_room 恢复历史未完结房间路由
	RoomID2RouteMap map[string]*model.RoomRouteEntry  //6 位房间号 -> 房间路由条目映射
	Node2RoomCount  map[int32]int32                   //独立 Room 节点槽位 ID -> 当前承载房间数统计
}
