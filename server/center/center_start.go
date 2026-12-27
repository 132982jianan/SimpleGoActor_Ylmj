package center

import (
	"simplegoactor/server/center/modules/actorhandler"
	"simplegoactor/server/center/modules/onlineroute"
	onlineroutemgr "simplegoactor/server/center/modules/onlineroute/manager"
	"simplegoactor/server/center/modules/roomdir"
	roomdirmgr "simplegoactor/server/center/modules/roomdir/manager"
	centerrpc "simplegoactor/server/center/modules/rpc"
	"simplegoactor/server/common/di"
)

/*
功能: Init 统一注册 Center 全局协调服全部单例到 DI 容器（零 init()）
*/
func Init(container *di.Container) {
	container.Provide(
		////////// 1. 全局房间目录与负载均衡领域（2）//////////
		&roomdirmgr.RoomDirectoryManager{}, //在唯一 RoomDirectoryActor 内串行分配 6 位房号与负载均衡选房
		&roomdir.RoomDirectoryService{},    //全局房间目录对外唯一服务入口

		////////// 2. 全服在线路由与跨 Game 顶号仲裁领域（2）//////////
		&onlineroutemgr.OnlineRouteManager{}, //在唯一 OnlineRouteActor 内维护全服玩家在线位置与跨节点互踢
		&onlineroute.OnlineRouteService{},    //全服在线路由对外唯一服务入口

		////////// 3. 本节点全部 ActorHandler 注册器（2）//////////
		&actorhandler.RoomDirectoryActorHandler{}, //向 ActorManager 绑定 RoomDirectoryActor 邮箱消息处理器
		&actorhandler.OnlineRouteActorHandler{},   //向 ActorManager 绑定 OnlineRouteActor 邮箱消息处理器

		////////// 4. 对外 gRPC 服务（1）//////////
		&centerrpc.CenterRpcImpl{}, //Center 全局协调服对外 gRPC 接口实现
	)
}
