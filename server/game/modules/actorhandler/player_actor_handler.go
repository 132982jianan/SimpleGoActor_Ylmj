package actorhandler

import (
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
Game 节点 PlayerActor 消息注册器（实现 di.ActorHandler）
*/
type PlayerActorHandler struct {
	playerService *player.PlayerService `inject:""` //处理玩家上下线、业务消息分发、远端推包与房卡落盘
}

/*
功能: RegisterActorHandlers 注册 PlayerActor 全部邮箱消息处理器
*/
func (playerActorHandler *PlayerActorHandler) RegisterActorHandlers() {
	playerBuilder := actor.Serve[playeractor.PlayerActorID, *playeractor.PlayerActorState]()

	/***************玩家请求***************/

	//功能：（Game.AccountActor -> Game.PlayerActor）玩家登录上线加载档案并校验当前活跃房间路由。
	actor.ProtoRequestSpawn[*rpcpb.PlayerOnlineAsk, *rpcpb.PlayerOnlineAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerOnline)

	//功能：（Game.SessionActor -> Game.PlayerActor）分发已认证玩家的大厅、战绩与牌桌业务上行请求。
	actor.ProtoRequest[*rpcpb.PlayerClientRequestAsk, *rpcpb.PlayerClientRequestAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerClientRequest)

	/***************非玩家请求***************/

	//功能：（Game.AccountActor -> Game.PlayerActor）会话断开时刷盘并异步通知所在 RoomActor 标记离线。
	actor.ProtoRequest[*rpcpb.PlayerOfflineAsk, *rpcpb.PlayerOfflineAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerOffline)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）接收独立 Room 节点或后台推送的客户端下行消息并转发至 SessionActor。
	actor.ProtoRequest[*rpcpb.PlayerPushClientMsgAsk, *rpcpb.PlayerPushClientMsgAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerPushClientMsg)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）房间结束/退房后清理玩家当前房号、追加战绩并退还预扣房卡。
	actor.ProtoRequestSpawn[*rpcpb.PlayerRoomEndedAsk, *rpcpb.PlayerRoomEndedAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerRoomEnded)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）Insight 后台增减在线玩家房卡或金币并实时推送客户端。
	actor.ProtoRequestSpawn[*rpcpb.PlayerModifyCurrencyAsk, *rpcpb.PlayerModifyCurrencyAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerModifyCurrency)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）Insight 后台查询在线玩家实时内存摘要。
	actor.ProtoRequest[*rpcpb.PlayerGetSummaryAsk, *rpcpb.PlayerGetSummaryAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerGetSummary)

	//功能：（Game.PlayerActor.Tick -> Game.PlayerActor）周期脏数据自动落盘。
	actor.ProtoRequest[*rpcpb.PlayerFlushTickAsk, *rpcpb.PlayerFlushTickAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerFlushTick)

	//功能：（Game.PlayerService.Stop -> Game.PlayerActor）优雅停服强制刷盘并退出玩家 Actor。
	actor.ProtoRequest[*rpcpb.PlayerShutdownAsk, *rpcpb.PlayerShutdownAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerShutdown)
}
