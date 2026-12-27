package actorhandler

import (
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/room/modules/mahjong"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
)

/*
Room 独立麻将房间服 RoomActor 消息注册器（实现 di.ActorHandler）
*/
type RoomActorHandler struct {
	roomService *mahjong.RoomService `inject:""` //处理单个麻将房间的建房、牌局、投票解散、聊天与机器人 Tick
}

/*
功能: RegisterActorHandlers 注册 RoomActor 全部邮箱消息处理器
*/
func (roomActorHandler *RoomActorHandler) RegisterActorHandlers() {
	roomBuilder := actor.Serve[roomactor.RoomActorID, *roomactor.RoomActorState]()

	/***************玩家请求***************/

	//功能：（Game.PlayerActor -> Room.RoomActor）创建麻将房间并让房主落座 0 号位。
	actor.ProtoSpawn[*rpcpb.RoomCreateAsk, *rpcpb.RoomCreateAnswer](roomBuilder, roomActorHandler.roomService.HandleCreateRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家跨 Game 节点加入房间（支持从 db_room 恢复）。
	actor.ProtoRequestSpawn[*rpcpb.RoomJoinAsk, *rpcpb.RoomJoinAnswer](roomBuilder, roomActorHandler.roomService.HandleJoinRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家断线重连恢复房间并刷新最新 GameNodeID。
	actor.ProtoRequestSpawn[*rpcpb.RoomReconnectAsk, *rpcpb.RoomReconnectAnswer](roomBuilder, roomActorHandler.roomService.HandleReconnectPlayer)

	//功能：（Game.PlayerActor -> Room.RoomActor）未开局非房主离开房间。
	actor.ProtoRequest[*rpcpb.RoomLeaveAsk, *rpcpb.RoomLeaveAnswer](roomBuilder, roomActorHandler.roomService.HandleLeaveRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）未开局房主直接解散房间。
	actor.ProtoRequest[*rpcpb.RoomDismissAsk, *rpcpb.RoomDismissAnswer](roomBuilder, roomActorHandler.roomService.HandleDismissRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家准备，全员就绪自动洗牌发牌开局。
	actor.ProtoRequest[*rpcpb.RoomReadyAsk, *rpcpb.RoomReadyAnswer](roomBuilder, roomActorHandler.roomService.HandleReady)

	//功能：（Game.PlayerActor -> Room.RoomActor）提交换三张选牌。
	actor.ProtoRequest[*rpcpb.RoomHuanSanZhangAsk, *rpcpb.RoomHuanSanZhangAnswer](roomBuilder, roomActorHandler.roomService.HandleHuanSanZhang)

	//功能：（Game.PlayerActor -> Room.RoomActor）提交定缺花色。
	actor.ProtoRequest[*rpcpb.RoomDingQueAsk, *rpcpb.RoomDingQueAnswer](roomBuilder, roomActorHandler.roomService.HandleDingQue)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家出牌并检测他家碰杠胡。
	actor.ProtoRequest[*rpcpb.RoomChuPaiAsk, *rpcpb.RoomChuPaiAnswer](roomBuilder, roomActorHandler.roomService.HandleChuPai)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家碰牌。
	actor.ProtoRequest[*rpcpb.RoomPengAsk, *rpcpb.RoomPengAnswer](roomBuilder, roomActorHandler.roomService.HandlePeng)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家杠牌（暗杠/点杠/弯杠与抢杠检测）。
	actor.ProtoRequest[*rpcpb.RoomGangAsk, *rpcpb.RoomGangAnswer](roomBuilder, roomActorHandler.roomService.HandleGang)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家胡牌（血战到底/血流成河）。
	actor.ProtoRequest[*rpcpb.RoomHuAsk, *rpcpb.RoomHuAnswer](roomBuilder, roomActorHandler.roomService.HandleHu)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家过牌放弃碰杠胡。
	actor.ProtoRequest[*rpcpb.RoomGuoAsk, *rpcpb.RoomGuoAnswer](roomBuilder, roomActorHandler.roomService.HandleGuo)

	//功能：（Game.PlayerActor -> Room.RoomActor）开局后发起中途投票解散。
	actor.ProtoRequest[*rpcpb.RoomDissolveStartAsk, *rpcpb.RoomDissolveStartAnswer](roomBuilder, roomActorHandler.roomService.HandleDissolveStart)

	//功能：（Game.PlayerActor -> Room.RoomActor）中途投票解散表态（同意/拒绝）。
	actor.ProtoRequest[*rpcpb.RoomDissolveVoteAsk, *rpcpb.RoomDissolveVoteAnswer](roomBuilder, roomActorHandler.roomService.HandleDissolveVote)

	//功能：（Game.PlayerActor -> Room.RoomActor）房主添加调试 AI 机器人补位。
	actor.ProtoRequest[*rpcpb.RoomAddBotAsk, *rpcpb.RoomAddBotAnswer](roomBuilder, roomActorHandler.roomService.HandleAddBot)

	//功能：（Game.PlayerActor -> Room.RoomActor）房主移除调试 AI 机器人。
	actor.ProtoRequest[*rpcpb.RoomRemoveBotAsk, *rpcpb.RoomRemoveBotAnswer](roomBuilder, roomActorHandler.roomService.HandleRemoveBot)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内自由文字聊天广播。
	actor.ProtoRequest[*rpcpb.RoomSendChatAsk, *rpcpb.RoomSendChatAnswer](roomBuilder, roomActorHandler.roomService.HandleSendChat)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内快捷短语聊天广播。
	actor.ProtoRequest[*rpcpb.RoomSendQuickChatAsk, *rpcpb.RoomSendQuickChatAnswer](roomBuilder, roomActorHandler.roomService.HandleSendQuickChat)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内表情包广播。
	actor.ProtoRequest[*rpcpb.RoomSendEmojiAsk, *rpcpb.RoomSendEmojiAnswer](roomBuilder, roomActorHandler.roomService.HandleSendEmoji)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内 Web 语音消息广播。
	actor.ProtoRequest[*rpcpb.RoomSendVoiceAsk, *rpcpb.RoomSendVoiceAnswer](roomBuilder, roomActorHandler.roomService.HandleSendVoice)

	/***************非玩家请求***************/

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家 WS 断线时更新座位离线状态。
	actor.ProtoRequest[*rpcpb.RoomSetPlayerOfflineAsk, *rpcpb.RoomSetPlayerOfflineAnswer](roomBuilder, roomActorHandler.roomService.HandleSetPlayerOffline)

	//功能：（Insight -> Room.RoomActor）管理员强制解散指定房间。
	actor.ProtoRequestSpawn[*rpcpb.RoomForceDissolveAsk, *rpcpb.RoomForceDissolveAnswer](roomBuilder, roomActorHandler.roomService.HandleForceDissolveRoom)

	//功能：（Insight -> Room.RoomActor）运维后台查询单个活跃房间实时快照。
	actor.ProtoRequestSpawn[*rpcpb.RoomGetSnapshotAsk, *rpcpb.RoomGetSnapshotAnswer](roomBuilder, roomActorHandler.roomService.HandleGetRoomSnapshot)

	//功能：（Room.RoomActor.Tick -> Room.RoomActor）500ms 驱动投票解散超时与 AI 机器人决策。
	actor.ProtoRequest[*rpcpb.RoomTickAsk, *rpcpb.RoomTickAnswer](roomBuilder, roomActorHandler.roomService.HandleTick)

	//功能：（Room.RoomService.Stop -> Room.RoomActor）优雅停服持久化房间镜像并退出 Actor。
	actor.ProtoRequest[*rpcpb.RoomShutdownAsk, *rpcpb.RoomShutdownAnswer](roomBuilder, roomActorHandler.roomService.HandleShutdown)
}
