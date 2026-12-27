package player

import (
	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/player/manager"
)

/*
玩家领域对外唯一服务入口
*/
type PlayerService struct {
	playerManager *manager.PlayerManager `inject:""` //在 PlayerActor 内处理上线加载、脏数据落盘、房卡调整与业务分发
}

/*
功能: Name 返回服务名称
*/
func (playerService *PlayerService) Name() string {
	return "PlayerService"
}

/*
功能: Order 返回玩家领域启动优先级
*/
func (playerService *PlayerService) Order() int {
	return di.OrderPlayer
}

/*
功能: Init 无额外动作
*/
func (playerService *PlayerService) Init() error {
	return nil
}

/*
功能: Start 无额外动作
*/
func (playerService *PlayerService) Start() error {
	return nil
}

/*
功能: Stop 优雅停服刷盘并关闭全部在线 PlayerActor
*/
func (playerService *PlayerService) Stop() error {
	return actor.FinalizeProto[playeractor.PlayerActorID](&rpcpb.PlayerShutdownAsk{})
}

/*
功能: CallPlayerActorOnline 同步唤醒指定 PlayerActor 上线加载主档
*/
func (playerService *PlayerService) CallPlayerActorOnline(
	playerID int64,
	sessionID int64,
	accountKey string,
	clientIP string,
) (*rpcpb.PlayerOnlineAnswer, error) {
	return actor.CallProto[*rpcpb.PlayerOnlineAnswer](
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerOnlineAsk{
			SessionId:  sessionID,
			AccountKey: accountKey,
			ClientIp:   clientIP,
		},
	)
}

/*
功能: PostPlayerActorOffline 异步通知指定 PlayerActor 玩家已断线
*/
func (playerService *PlayerService) PostPlayerActorOffline(playerID int64, sessionID int64) error {
	return actor.PostProto(
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerOfflineAsk{SessionId: sessionID},
	)
}

/*
功能: PostPlayerActorClientRequest 异步将客户端上行协议投递至对应 PlayerActor 邮箱
*/
func (playerService *PlayerService) PostPlayerActorClientRequest(playerID int64, sessionID int64, msgID int32, seq int32, body []byte) {
	_ = actor.PostProto(
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerClientRequestAsk{
			SessionId: sessionID,
			MsgId:     msgID,
			Seq:       seq,
			Body:      body,
		},
	)
}

/*
功能: PostPlayerActorPushRaw 异步向指定玩家投递远端下行协议字节（由 RoomActor / Insight 触发）
*/
func (playerService *PlayerService) PostPlayerActorPushRaw(playerID int64, msgID int32, body []byte) {
	_ = actor.PostProto(
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerPushClientMsgAsk{
			MsgId: msgID,
			Body:  body,
		},
	)
}

/*
功能: BroadcastPlayerActorPushRaw 向本节点全部存活 PlayerActor 广播下行协议字节
*/
func (playerService *PlayerService) BroadcastPlayerActorPushRaw(msgID int32, body []byte) int32 {
	_ = actor.BroadcastProto[playeractor.PlayerActorID](&rpcpb.PlayerPushClientMsgAsk{
		MsgId: msgID,
		Body:  body,
	})
	return int32(actor.ActiveCount[playeractor.PlayerActorID]())
}

/*
功能: PostPlayerActorRoomEnded 异步通知 PlayerActor 房间结束/退房并处理退卡与战绩追加
*/
func (playerService *PlayerService) PostPlayerActorRoomEnded(playerID int64, ask *rpcpb.PlayerRoomEndedAsk) {
	_ = actor.PostProto(playeractor.PlayerActorID{PlayerID: playerID}, ask)
}

/*
功能: CallPlayerActorModifyCurrency 同步调用在线 PlayerActor 调整房卡/金币并实时推送
*/
func (playerService *PlayerService) CallPlayerActorModifyCurrency(
	playerID int64,
	ask *rpcpb.PlayerModifyCurrencyAsk,
) (*rpcpb.PlayerModifyCurrencyAnswer, error) {
	return actor.CallProto[*rpcpb.PlayerModifyCurrencyAnswer](
		playeractor.PlayerActorID{PlayerID: playerID},
		ask,
	)
}

/*
功能: CallPlayerActorGetSummary 同步查询在线 PlayerActor 内存摘要
*/
func (playerService *PlayerService) CallPlayerActorGetSummary(playerID int64) (*rpcpb.PlayerGetSummaryAnswer, error) {
	return actor.CallProto[*rpcpb.PlayerGetSummaryAnswer](
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerGetSummaryAsk{},
	)
}

/*
功能: SendProtoToPlayer 在 PlayerActor 协程内向客户端发送 Protobuf 响应或推送
*/
func (playerService *PlayerService) SendProtoToPlayer(playerActor *playeractor.PlayerActor, msgID clientpb.MsgId, protoMessage proto.Message) {
	playerService.playerManager.SendProtoToPlayer(playerActor, msgID, protoMessage)
}

/*
功能: SavePlayerNow 立即落盘当前玩家脏数据
*/
func (playerService *PlayerService) SavePlayerNow(playerActor *playeractor.PlayerActor) {
	playerService.playerManager.SavePlayerNow(playerActor)
}

/*
功能: HandlePlayerOnline ActorHandler 回调：玩家上线
*/
func (playerService *PlayerService) HandlePlayerOnline(playerActor *playeractor.PlayerActor, ask *rpcpb.PlayerOnlineAsk) (*rpcpb.PlayerOnlineAnswer, error) {
	return playerService.playerManager.HandlePlayerOnline(playerActor, ask)
}

/*
功能: HandlePlayerOffline ActorHandler 回调：玩家离线
*/
func (playerService *PlayerService) HandlePlayerOffline(playerActor *playeractor.PlayerActor, ask *rpcpb.PlayerOfflineAsk) (*rpcpb.PlayerOfflineAnswer, error) {
	return playerService.playerManager.HandlePlayerOffline(playerActor, ask)
}

/*
功能: HandlePlayerClientRequest ActorHandler 回调：处理客户端上行协议
*/
func (playerService *PlayerService) HandlePlayerClientRequest(playerActor *playeractor.PlayerActor, ask *rpcpb.PlayerClientRequestAsk) (*rpcpb.PlayerClientRequestAnswer, error) {
	return playerService.playerManager.HandlePlayerClientRequest(playerActor, ask)
}

/*
功能: HandlePlayerPushClientMsg ActorHandler 回调：转发下行推送至 SessionActor
*/
func (playerService *PlayerService) HandlePlayerPushClientMsg(playerActor *playeractor.PlayerActor, ask *rpcpb.PlayerPushClientMsgAsk) (*rpcpb.PlayerPushClientMsgAnswer, error) {
	return playerService.playerManager.HandlePlayerPushClientMsg(playerActor, ask)
}

/*
功能: HandlePlayerRoomEnded ActorHandler 回调：房间结束清理与战绩入账
*/
func (playerService *PlayerService) HandlePlayerRoomEnded(playerActor *playeractor.PlayerActor, ask *rpcpb.PlayerRoomEndedAsk) (*rpcpb.PlayerRoomEndedAnswer, error) {
	return playerService.playerManager.HandlePlayerRoomEnded(playerActor, ask)
}

/*
功能: HandlePlayerModifyCurrency ActorHandler 回调：运维后台房卡金币充扣
*/
func (playerService *PlayerService) HandlePlayerModifyCurrency(playerActor *playeractor.PlayerActor, ask *rpcpb.PlayerModifyCurrencyAsk) (*rpcpb.PlayerModifyCurrencyAnswer, error) {
	return playerService.playerManager.HandlePlayerModifyCurrency(playerActor, ask)
}

/*
功能: HandlePlayerGetSummary ActorHandler 回调：查询在线玩家摘要
*/
func (playerService *PlayerService) HandlePlayerGetSummary(playerActor *playeractor.PlayerActor, _ *rpcpb.PlayerGetSummaryAsk) (*rpcpb.PlayerGetSummaryAnswer, error) {
	return playerService.playerManager.HandlePlayerGetSummary(playerActor)
}

/*
功能: HandlePlayerFlushTick ActorHandler 回调：周期脏数据刷盘
*/
func (playerService *PlayerService) HandlePlayerFlushTick(playerActor *playeractor.PlayerActor, _ *rpcpb.PlayerFlushTickAsk) (*rpcpb.PlayerFlushTickAnswer, error) {
	return playerService.playerManager.HandlePlayerFlushTick(playerActor)
}

/*
功能: HandlePlayerShutdown ActorHandler 回调：停服强制刷盘并退出
*/
func (playerService *PlayerService) HandlePlayerShutdown(playerActor *playeractor.PlayerActor, _ *rpcpb.PlayerShutdownAsk) (*rpcpb.PlayerShutdownAnswer, error) {
	return playerService.playerManager.HandlePlayerShutdown(playerActor)
}
