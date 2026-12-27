package actorhandler

import (
	"simplegoactor/server/center/modules/roomdir"
	roomdiractor "simplegoactor/server/center/modules/roomdir/actor"
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
)

/*
Center 节点 RoomDirectoryActor 消息注册器（实现 di.ActorHandler）
*/
type RoomDirectoryActorHandler struct {
	roomDirectoryService *roomdir.RoomDirectoryService `inject:""` //处理 6 位房号分配、查询、释放与活跃房分页
}

/*
功能: RegisterActorHandlers 注册 RoomDirectoryActor 全部邮箱消息处理器
*/
func (roomDirectoryActorHandler *RoomDirectoryActorHandler) RegisterActorHandlers() {
	dirBuilder := actor.Serve[roomdiractor.RoomDirectoryActorID, *roomdiractor.RoomDirectoryActorState]()

	/***************玩家请求***************/

	//功能：（Game.PlayerActor -> Center.RoomDirectoryActor）分配全局唯一 6 位房号并挑选低负载 Room 节点。
	actor.ProtoRequestSpawn[*rpcpb.CenterAllocRoomAsk, *rpcpb.CenterAllocRoomAnswer](dirBuilder, roomDirectoryActorHandler.roomDirectoryService.HandleAllocRoom)

	//功能：（Game.PlayerActor -> Center.RoomDirectoryActor）查询指定 6 位房号当前所在的 Room 节点。
	actor.ProtoRequestSpawn[*rpcpb.CenterQueryRoomRouteAsk, *rpcpb.CenterQueryRoomRouteAnswer](dirBuilder, roomDirectoryActorHandler.roomDirectoryService.HandleQueryRoomRoute)

	/***************非玩家请求***************/

	//功能：（Room.RoomActor -> Center.RoomDirectoryActor）房间销毁后释放 6 位房号路由并扣减负载计数。
	actor.ProtoRequestSpawn[*rpcpb.CenterReleaseRoomRouteAsk, *rpcpb.CenterReleaseRoomRouteAnswer](dirBuilder, roomDirectoryActorHandler.roomDirectoryService.HandleReleaseRoomRoute)

	//功能：（Insight -> Center.RoomDirectoryActor）分页列出全服活跃房间目录供运维监控。
	actor.ProtoRequestSpawn[*rpcpb.CenterListActiveRoomsAsk, *rpcpb.CenterListActiveRoomsAnswer](dirBuilder, roomDirectoryActorHandler.roomDirectoryService.HandleListActiveRooms)

	//功能：（Center.RoomDirectoryService.Stop -> Center.RoomDirectoryActor）优雅停服关闭全局目录 Actor。
	actor.ProtoRequest[*rpcpb.CenterActorShutdownAsk, *rpcpb.CenterActorShutdownAnswer](dirBuilder, roomDirectoryActorHandler.roomDirectoryService.HandleShutdown)
}
