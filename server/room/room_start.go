package room

import (
	"simplegoactor/server/common/di"
	"simplegoactor/server/room/modules/actorhandler"
	"simplegoactor/server/room/modules/mahjong"
	mahjongmgr "simplegoactor/server/room/modules/mahjong/manager"
	roomrpc "simplegoactor/server/room/modules/rpc"
)

/*
功能: Init 统一注册独立麻将房间服 Room 节点全部单例到 DI 容器（零 init()）
*/
func Init(container *di.Container) {
	container.Provide(
		////////// 1. 麻将牌桌领域管理器与服务入口（7）//////////
		&mahjongmgr.RoomPushManager{},        //跨 Game 节点批量异步推包管理器
		&mahjongmgr.RoomProtoManager{},       //房间快照、重连同步与战绩 Protobuf 视图转换器
		&mahjongmgr.RoomLifecycleManager{},   //房间建房、入座、重连、离座、未开局解散与机器人管理
		&mahjongmgr.RoomSettlementManager{},  //血战到底/血流成河算番、查大叫、退税与战绩录像归档
		&mahjongmgr.RoomPlayManager{},        //四川麻将完整行牌状态机（换三张/定缺/摸打/碰杠胡/抢杠/过胡）
		&mahjongmgr.RoomDissolveBotManager{}, //中途投票解散、管理员强解、房内聊天与 AI 机器人 Tick 驱动
		&mahjong.RoomService{},               //独立房间服对外唯一领域服务入口

		////////// 2. RoomActor 邮箱处理器注册器（1）//////////
		&actorhandler.RoomActorHandler{}, //向 ActorManager 绑定 RoomActor 全部邮箱消息处理器

		////////// 3. 对外 gRPC 服务（1）//////////
		&roomrpc.RoomRpcImpl{}, //Room 节点对外 gRPC 接口实现
	)
}
