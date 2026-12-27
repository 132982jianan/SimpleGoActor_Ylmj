package roomproxy

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy/manager"
)

/*
牌桌代理领域对外唯一服务入口（负责将客户端牌桌与社交指令转发至目标独立 Room 节点）
*/
type RoomProxyService struct {
	roomProxyManager *manager.RoomProxyManager `inject:""` //执行房间路由解析与 Room gRPC 指令转发
}

/*
功能: HandleRoomReady 转发玩家准备请求
*/
func (roomProxyService *RoomProxyService) HandleRoomReady(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomReady(playerActor)
}

/*
功能: HandleRoomHuanPai 转发换三张选牌请求
*/
func (roomProxyService *RoomProxyService) HandleRoomHuanPai(playerActor *playeractor.PlayerActor, req *clientpb.RoomHuanPaiReq) {
	roomProxyService.roomProxyManager.HandleRoomHuanPai(playerActor, req)
}

/*
功能: HandleRoomDingQue 转发定缺花色请求
*/
func (roomProxyService *RoomProxyService) HandleRoomDingQue(playerActor *playeractor.PlayerActor, req *clientpb.RoomDingQueReq) {
	roomProxyService.roomProxyManager.HandleRoomDingQue(playerActor, req)
}

/*
功能: HandleRoomChuPai 转发玩家出牌请求
*/
func (roomProxyService *RoomProxyService) HandleRoomChuPai(playerActor *playeractor.PlayerActor, req *clientpb.RoomChuPaiReq) {
	roomProxyService.roomProxyManager.HandleRoomChuPai(playerActor, req)
}

/*
功能: HandleRoomPeng 转发玩家碰牌请求
*/
func (roomProxyService *RoomProxyService) HandleRoomPeng(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomPeng(playerActor)
}

/*
功能: HandleRoomGang 转发玩家杠牌请求
*/
func (roomProxyService *RoomProxyService) HandleRoomGang(playerActor *playeractor.PlayerActor, req *clientpb.RoomGangReq) {
	roomProxyService.roomProxyManager.HandleRoomGang(playerActor, req)
}

/*
功能: HandleRoomHu 转发玩家胡牌请求
*/
func (roomProxyService *RoomProxyService) HandleRoomHu(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomHu(playerActor)
}

/*
功能: HandleRoomGuo 转发玩家过牌请求
*/
func (roomProxyService *RoomProxyService) HandleRoomGuo(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomGuo(playerActor)
}

/*
功能: HandleRoomLeave 转发未开局退房请求
*/
func (roomProxyService *RoomProxyService) HandleRoomLeave(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomLeave(playerActor)
}

/*
功能: HandleRoomDismiss 转发未开局房主直接解散请求
*/
func (roomProxyService *RoomProxyService) HandleRoomDismiss(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomDismiss(playerActor)
}

/*
功能: HandleRoomDissolveStart 转发发起中途投票解散请求
*/
func (roomProxyService *RoomProxyService) HandleRoomDissolveStart(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomDissolveStart(playerActor)
}

/*
功能: HandleRoomDissolveVote 转发投票解散表态请求
*/
func (roomProxyService *RoomProxyService) HandleRoomDissolveVote(playerActor *playeractor.PlayerActor, req *clientpb.RoomDissolveVoteReq) {
	roomProxyService.roomProxyManager.HandleRoomDissolveVote(playerActor, req)
}

/*
功能: HandleRoomAddBot 转发房主添加 AI 调试机器人请求
*/
func (roomProxyService *RoomProxyService) HandleRoomAddBot(playerActor *playeractor.PlayerActor, req *clientpb.RoomAddBotReq) {
	roomProxyService.roomProxyManager.HandleRoomAddBot(playerActor, req)
}

/*
功能: HandleRoomRemoveBot 转发房主移除 AI 调试机器人请求
*/
func (roomProxyService *RoomProxyService) HandleRoomRemoveBot(playerActor *playeractor.PlayerActor, req *clientpb.RoomRemoveBotReq) {
	roomProxyService.roomProxyManager.HandleRoomRemoveBot(playerActor, req)
}

/*
功能: HandleRoomChat 转发房内自由文字聊天请求
*/
func (roomProxyService *RoomProxyService) HandleRoomChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomChatReq) {
	roomProxyService.roomProxyManager.HandleRoomChat(playerActor, req)
}

/*
功能: HandleRoomQuickChat 转发房内快捷短语请求
*/
func (roomProxyService *RoomProxyService) HandleRoomQuickChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomQuickChatReq) {
	roomProxyService.roomProxyManager.HandleRoomQuickChat(playerActor, req)
}

/*
功能: HandleRoomEmoji 转发房内表情包请求
*/
func (roomProxyService *RoomProxyService) HandleRoomEmoji(playerActor *playeractor.PlayerActor, req *clientpb.RoomEmojiReq) {
	roomProxyService.roomProxyManager.HandleRoomEmoji(playerActor, req)
}

/*
功能: HandleRoomVoice 转发房内 Web 语音请求
*/
func (roomProxyService *RoomProxyService) HandleRoomVoice(playerActor *playeractor.PlayerActor, req *clientpb.RoomVoiceReq) {
	roomProxyService.roomProxyManager.HandleRoomVoice(playerActor, req)
}
