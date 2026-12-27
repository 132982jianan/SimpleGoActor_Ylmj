package mahjong

import (
	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/rpcpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/manager"
)

/*
独立麻将房间领域对外唯一服务入口（托管 RoomActor 生命周期、全部牌桌同步/异步调用路由）
*/
type RoomService struct {
	roomLifecycleManager   *manager.RoomLifecycleManager   `inject:""` //处理建房、入座、重连、离线、退房、未开局解散与机器人管理
	roomPlayManager        *manager.RoomPlayManager        `inject:""` //处理血战到底与血流成河行牌状态机
	roomDissolveBotManager *manager.RoomDissolveBotManager `inject:""` //处理中途投票解散、管理员强解、聊天与 AI 机器人 Tick
}

/*
功能: Name 返回服务名称
*/
func (roomService *RoomService) Name() string {
	return "RoomService"
}

/*
功能: Order 返回业务服务启动优先级
*/
func (roomService *RoomService) Order() int {
	return di.OrderBusiness
}

/*
功能: Init 无额外初始化动作
*/
func (roomService *RoomService) Init() error {
	return nil
}

/*
功能: Start 无额外动作
*/
func (roomService *RoomService) Start() error {
	return nil
}

/*
功能: Stop 优雅停服持久化所有活跃房间镜像并关闭全部 RoomActor
*/
func (roomService *RoomService) Stop() error {
	return commonactor.FinalizeProto[roomactor.RoomActorID](&rpcpb.RoomShutdownAsk{})
}

// ==================== 对外 CallRoomActor* 强类型封装 ====================

func (roomService *RoomService) CallRoomActorCreate(ask *rpcpb.RoomCreateAsk) (*rpcpb.RoomCreateAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomCreateAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorJoin(ask *rpcpb.RoomJoinAsk) (*rpcpb.RoomJoinAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomJoinAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorReconnect(ask *rpcpb.RoomReconnectAsk) (*rpcpb.RoomReconnectAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomReconnectAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorLeave(ask *rpcpb.RoomLeaveAsk) (*rpcpb.RoomLeaveAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomLeaveAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorDismiss(ask *rpcpb.RoomDismissAsk) (*rpcpb.RoomDismissAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomDismissAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSetOffline(ask *rpcpb.RoomSetPlayerOfflineAsk) (*rpcpb.RoomSetPlayerOfflineAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSetPlayerOfflineAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorReady(ask *rpcpb.RoomReadyAsk) (*rpcpb.RoomReadyAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomReadyAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorHuanSanZhang(ask *rpcpb.RoomHuanSanZhangAsk) (*rpcpb.RoomHuanSanZhangAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomHuanSanZhangAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorDingQue(ask *rpcpb.RoomDingQueAsk) (*rpcpb.RoomDingQueAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomDingQueAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorChuPai(ask *rpcpb.RoomChuPaiAsk) (*rpcpb.RoomChuPaiAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomChuPaiAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorPeng(ask *rpcpb.RoomPengAsk) (*rpcpb.RoomPengAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomPengAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorGang(ask *rpcpb.RoomGangAsk) (*rpcpb.RoomGangAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomGangAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorHu(ask *rpcpb.RoomHuAsk) (*rpcpb.RoomHuAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomHuAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorGuo(ask *rpcpb.RoomGuoAsk) (*rpcpb.RoomGuoAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomGuoAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorDissolveStart(ask *rpcpb.RoomDissolveStartAsk) (*rpcpb.RoomDissolveStartAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomDissolveStartAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorDissolveVote(ask *rpcpb.RoomDissolveVoteAsk) (*rpcpb.RoomDissolveVoteAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomDissolveVoteAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorAddBot(ask *rpcpb.RoomAddBotAsk) (*rpcpb.RoomAddBotAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomAddBotAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorRemoveBot(ask *rpcpb.RoomRemoveBotAsk) (*rpcpb.RoomRemoveBotAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomRemoveBotAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendChat(ask *rpcpb.RoomSendChatAsk) (*rpcpb.RoomSendChatAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendChatAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendQuickChat(ask *rpcpb.RoomSendQuickChatAsk) (*rpcpb.RoomSendQuickChatAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendQuickChatAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendEmoji(ask *rpcpb.RoomSendEmojiAsk) (*rpcpb.RoomSendEmojiAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendEmojiAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendVoice(ask *rpcpb.RoomSendVoiceAsk) (*rpcpb.RoomSendVoiceAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendVoiceAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorForceDissolve(ask *rpcpb.RoomForceDissolveAsk) (*rpcpb.RoomForceDissolveAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomForceDissolveAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorGetSnapshot(ask *rpcpb.RoomGetSnapshotAsk) (*rpcpb.RoomGetSnapshotAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomGetSnapshotAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

// ==================== ActorHandler 邮箱回调入口 ====================

func (roomService *RoomService) HandleCreateRoom(roomActor *roomactor.RoomActor, ask *rpcpb.RoomCreateAsk) (*rpcpb.RoomCreateAnswer, error) {
	return roomService.roomLifecycleManager.HandleCreateRoom(roomActor, ask)
}

func (roomService *RoomService) HandleJoinRoom(roomActor *roomactor.RoomActor, ask *rpcpb.RoomJoinAsk) (*rpcpb.RoomJoinAnswer, error) {
	return roomService.roomLifecycleManager.HandleJoinRoom(roomActor, ask)
}

func (roomService *RoomService) HandleReconnectPlayer(roomActor *roomactor.RoomActor, ask *rpcpb.RoomReconnectAsk) (*rpcpb.RoomReconnectAnswer, error) {
	return roomService.roomLifecycleManager.HandleReconnectPlayer(roomActor, ask)
}

func (roomService *RoomService) HandleLeaveRoom(roomActor *roomactor.RoomActor, ask *rpcpb.RoomLeaveAsk) (*rpcpb.RoomLeaveAnswer, error) {
	return roomService.roomLifecycleManager.HandleLeaveRoom(roomActor, ask)
}

func (roomService *RoomService) HandleDismissRoom(roomActor *roomactor.RoomActor, ask *rpcpb.RoomDismissAsk) (*rpcpb.RoomDismissAnswer, error) {
	return roomService.roomLifecycleManager.HandleDismissRoom(roomActor, ask)
}

func (roomService *RoomService) HandleSetPlayerOffline(roomActor *roomactor.RoomActor, ask *rpcpb.RoomSetPlayerOfflineAsk) (*rpcpb.RoomSetPlayerOfflineAnswer, error) {
	return roomService.roomLifecycleManager.HandleSetPlayerOffline(roomActor, ask)
}

func (roomService *RoomService) HandleReady(roomActor *roomactor.RoomActor, ask *rpcpb.RoomReadyAsk) (*rpcpb.RoomReadyAnswer, error) {
	return roomService.roomPlayManager.HandleReady(roomActor, ask)
}

func (roomService *RoomService) HandleHuanSanZhang(roomActor *roomactor.RoomActor, ask *rpcpb.RoomHuanSanZhangAsk) (*rpcpb.RoomHuanSanZhangAnswer, error) {
	return roomService.roomPlayManager.HandleHuanSanZhang(roomActor, ask)
}

func (roomService *RoomService) HandleDingQue(roomActor *roomactor.RoomActor, ask *rpcpb.RoomDingQueAsk) (*rpcpb.RoomDingQueAnswer, error) {
	return roomService.roomPlayManager.HandleDingQue(roomActor, ask)
}

func (roomService *RoomService) HandleChuPai(roomActor *roomactor.RoomActor, ask *rpcpb.RoomChuPaiAsk) (*rpcpb.RoomChuPaiAnswer, error) {
	return roomService.roomPlayManager.HandleChuPai(roomActor, ask)
}

func (roomService *RoomService) HandlePeng(roomActor *roomactor.RoomActor, ask *rpcpb.RoomPengAsk) (*rpcpb.RoomPengAnswer, error) {
	return roomService.roomPlayManager.HandlePeng(roomActor, ask)
}

func (roomService *RoomService) HandleGang(roomActor *roomactor.RoomActor, ask *rpcpb.RoomGangAsk) (*rpcpb.RoomGangAnswer, error) {
	return roomService.roomPlayManager.HandleGang(roomActor, ask)
}

func (roomService *RoomService) HandleHu(roomActor *roomactor.RoomActor, ask *rpcpb.RoomHuAsk) (*rpcpb.RoomHuAnswer, error) {
	return roomService.roomPlayManager.HandleHu(roomActor, ask)
}

func (roomService *RoomService) HandleGuo(roomActor *roomactor.RoomActor, ask *rpcpb.RoomGuoAsk) (*rpcpb.RoomGuoAnswer, error) {
	return roomService.roomPlayManager.HandleGuo(roomActor, ask)
}

func (roomService *RoomService) HandleDissolveStart(roomActor *roomactor.RoomActor, ask *rpcpb.RoomDissolveStartAsk) (*rpcpb.RoomDissolveStartAnswer, error) {
	return roomService.roomDissolveBotManager.HandleDissolveStart(roomActor, ask)
}

func (roomService *RoomService) HandleDissolveVote(roomActor *roomactor.RoomActor, ask *rpcpb.RoomDissolveVoteAsk) (*rpcpb.RoomDissolveVoteAnswer, error) {
	return roomService.roomDissolveBotManager.HandleDissolveVote(roomActor, ask)
}

func (roomService *RoomService) HandleAddBot(roomActor *roomactor.RoomActor, ask *rpcpb.RoomAddBotAsk) (*rpcpb.RoomAddBotAnswer, error) {
	return roomService.roomLifecycleManager.HandleAddBot(roomActor, ask)
}

func (roomService *RoomService) HandleRemoveBot(roomActor *roomactor.RoomActor, ask *rpcpb.RoomRemoveBotAsk) (*rpcpb.RoomRemoveBotAnswer, error) {
	return roomService.roomLifecycleManager.HandleRemoveBot(roomActor, ask)
}

func (roomService *RoomService) HandleSendChat(roomActor *roomactor.RoomActor, ask *rpcpb.RoomSendChatAsk) (*rpcpb.RoomSendChatAnswer, error) {
	return roomService.roomDissolveBotManager.HandleSendChat(roomActor, ask)
}

func (roomService *RoomService) HandleSendQuickChat(roomActor *roomactor.RoomActor, ask *rpcpb.RoomSendQuickChatAsk) (*rpcpb.RoomSendQuickChatAnswer, error) {
	return roomService.roomDissolveBotManager.HandleSendQuickChat(roomActor, ask)
}

func (roomService *RoomService) HandleSendEmoji(roomActor *roomactor.RoomActor, ask *rpcpb.RoomSendEmojiAsk) (*rpcpb.RoomSendEmojiAnswer, error) {
	return roomService.roomDissolveBotManager.HandleSendEmoji(roomActor, ask)
}

func (roomService *RoomService) HandleSendVoice(roomActor *roomactor.RoomActor, ask *rpcpb.RoomSendVoiceAsk) (*rpcpb.RoomSendVoiceAnswer, error) {
	return roomService.roomDissolveBotManager.HandleSendVoice(roomActor, ask)
}

func (roomService *RoomService) HandleForceDissolveRoom(roomActor *roomactor.RoomActor, ask *rpcpb.RoomForceDissolveAsk) (*rpcpb.RoomForceDissolveAnswer, error) {
	return roomService.roomDissolveBotManager.HandleForceDissolveRoom(roomActor, ask)
}

func (roomService *RoomService) HandleGetRoomSnapshot(roomActor *roomactor.RoomActor, _ *rpcpb.RoomGetSnapshotAsk) (*rpcpb.RoomGetSnapshotAnswer, error) {
	return roomService.roomLifecycleManager.HandleGetRoomSnapshot(roomActor)
}

func (roomService *RoomService) HandleTick(roomActor *roomactor.RoomActor, _ *rpcpb.RoomTickAsk) (*rpcpb.RoomTickAnswer, error) {
	return roomService.roomDissolveBotManager.HandleTick(roomActor)
}

func (roomService *RoomService) HandleShutdown(roomActor *roomactor.RoomActor, _ *rpcpb.RoomShutdownAsk) (*rpcpb.RoomShutdownAnswer, error) {
	return roomService.roomLifecycleManager.HandleShutdown(roomActor)
}
