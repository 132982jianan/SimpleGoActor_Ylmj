package actor

import "simplegoactor/server/common/actor"

// RoomDirectoryActor 全局唯一房间目录与负载均衡路由 Actor
// 串行生成不重复 6 位房间号、按负载分配独立 Room 节点并维护全服活跃房间路由表。
type RoomDirectoryActor = actor.Actor[RoomDirectoryActorID, *RoomDirectoryActorState]
