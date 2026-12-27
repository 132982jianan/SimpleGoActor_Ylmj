package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
未开局房主移除 AI 调试机器人协议处理器
*/
type MsgRoomRemoveBotHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //将客户端牌桌与房内聊天指令代理转发至目标独立 Room 节点
}

/*
功能: Handle 处理客户端 RoomRemoveBotReq 请求并转发至独立 Room 节点
*/
func (msgRoomRemoveBotHandler *MsgRoomRemoveBotHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.RoomRemoveBotReq) {
	msgRoomRemoveBotHandler.roomProxyService.HandleRoomRemoveBot(playerActor, req)
}
