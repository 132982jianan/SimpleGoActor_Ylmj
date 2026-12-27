package actor

import "simplegoactor/server/common/actor"

// RoomActor 单个 6 位房间号独占的麻将牌桌无锁 Actor
// 串行处理 4 座位入座、换三张、定缺、摸打碰杠胡、结算、投票解散与 AI 调试机器人。
type RoomActor = actor.Actor[RoomActorID, *RoomActorState]
