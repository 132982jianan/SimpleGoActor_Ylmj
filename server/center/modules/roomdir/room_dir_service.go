package roomdir

import (
	"simplegoactor/server/center/modules/roomdir/actor"
	"simplegoactor/server/center/modules/roomdir/manager"
	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/rpcpb"
)

/*
全局房间目录服务对外唯一入口（托管 RoomDirectoryActor 的生命周期与调用转发）
*/
type RoomDirectoryService struct {
	roomDirectoryManager *manager.RoomDirectoryManager `inject:""` //在唯一 RoomDirectoryActor 内执行 6 位房号分配与负载路由
}

/*
功能: Name 返回服务名称
*/
func (roomDirectoryService *RoomDirectoryService) Name() string {
	return "RoomDirectoryService"
}

/*
功能: Order 返回业务模块启动优先级
*/
func (roomDirectoryService *RoomDirectoryService) Order() int {
	return di.OrderBusiness
}

/*
功能: Init 无额外初始化动作
*/
func (roomDirectoryService *RoomDirectoryService) Init() error {
	return nil
}

/*
功能: Start 启动完成
*/
func (roomDirectoryService *RoomDirectoryService) Start() error {
	return nil
}

/*
功能: Stop 优雅停服关闭全局 RoomDirectoryActor
*/
func (roomDirectoryService *RoomDirectoryService) Stop() error {
	_, _ = commonactor.CallProto[*rpcpb.CenterActorShutdownAnswer](
		actor.RoomDirectoryActorID{SingletonID: actor.RoomDirectorySingletonID},
		&rpcpb.CenterActorShutdownAsk{},
	)
	return nil
}

/*
功能: CallRoomDirectoryActorAllocRoom 向全局 RoomDirectoryActor 申请分配唯一 6 位房号与 Room 节点
*/
func (roomDirectoryService *RoomDirectoryService) CallRoomDirectoryActorAllocRoom(
	ask *rpcpb.CenterAllocRoomAsk,
) (*rpcpb.CenterAllocRoomAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterAllocRoomAnswer](
		actor.RoomDirectoryActorID{SingletonID: actor.RoomDirectorySingletonID},
		ask,
	)
}

/*
功能: CallRoomDirectoryActorQueryRoomRoute 向全局 RoomDirectoryActor 查询指定房间号路由
*/
func (roomDirectoryService *RoomDirectoryService) CallRoomDirectoryActorQueryRoomRoute(
	ask *rpcpb.CenterQueryRoomRouteAsk,
) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterQueryRoomRouteAnswer](
		actor.RoomDirectoryActorID{SingletonID: actor.RoomDirectorySingletonID},
		ask,
	)
}

/*
功能: CallRoomDirectoryActorReleaseRoomRoute 向全局 RoomDirectoryActor 释放已销毁房间路由
*/
func (roomDirectoryService *RoomDirectoryService) CallRoomDirectoryActorReleaseRoomRoute(
	ask *rpcpb.CenterReleaseRoomRouteAsk,
) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterReleaseRoomRouteAnswer](
		actor.RoomDirectoryActorID{SingletonID: actor.RoomDirectorySingletonID},
		ask,
	)
}

/*
功能: CallRoomDirectoryActorListActiveRooms 分页查询全服活跃房间目录
*/
func (roomDirectoryService *RoomDirectoryService) CallRoomDirectoryActorListActiveRooms(
	ask *rpcpb.CenterListActiveRoomsAsk,
) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterListActiveRoomsAnswer](
		actor.RoomDirectoryActorID{SingletonID: actor.RoomDirectorySingletonID},
		ask,
	)
}

/*
功能: HandleAllocRoom ActorHandler 回调：处理房号分配
*/
func (roomDirectoryService *RoomDirectoryService) HandleAllocRoom(
	roomDirectoryActor *actor.RoomDirectoryActor,
	ask *rpcpb.CenterAllocRoomAsk,
) (*rpcpb.CenterAllocRoomAnswer, error) {
	return roomDirectoryService.roomDirectoryManager.HandleAllocRoom(roomDirectoryActor, ask)
}

/*
功能: HandleQueryRoomRoute ActorHandler 回调：查询房间路由
*/
func (roomDirectoryService *RoomDirectoryService) HandleQueryRoomRoute(
	roomDirectoryActor *actor.RoomDirectoryActor,
	ask *rpcpb.CenterQueryRoomRouteAsk,
) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	return roomDirectoryService.roomDirectoryManager.HandleQueryRoomRoute(roomDirectoryActor, ask)
}

/*
功能: HandleReleaseRoomRoute ActorHandler 回调：释放房间路由
*/
func (roomDirectoryService *RoomDirectoryService) HandleReleaseRoomRoute(
	roomDirectoryActor *actor.RoomDirectoryActor,
	ask *rpcpb.CenterReleaseRoomRouteAsk,
) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	return roomDirectoryService.roomDirectoryManager.HandleReleaseRoomRoute(roomDirectoryActor, ask)
}

/*
功能: HandleListActiveRooms ActorHandler 回调：分页列出活跃房间
*/
func (roomDirectoryService *RoomDirectoryService) HandleListActiveRooms(
	roomDirectoryActor *actor.RoomDirectoryActor,
	ask *rpcpb.CenterListActiveRoomsAsk,
) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	return roomDirectoryService.roomDirectoryManager.HandleListActiveRooms(roomDirectoryActor, ask)
}

/*
功能: HandleShutdown ActorHandler 回调：停服关闭
*/
func (roomDirectoryService *RoomDirectoryService) HandleShutdown(
	roomDirectoryActor *actor.RoomDirectoryActor,
	_ *rpcpb.CenterActorShutdownAsk,
) (*rpcpb.CenterActorShutdownAnswer, error) {
	return roomDirectoryService.roomDirectoryManager.HandleShutdown(roomDirectoryActor)
}
