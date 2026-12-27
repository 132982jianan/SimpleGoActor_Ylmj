package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
未开局房主添加 AI 调试机器人协议处理器
*/
type MsgRoomAddBotHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //将客户端牌桌与房内聊天指令代理转发至目标独立 Room 节点
}

/*
功能: Handle 处理客户端 RoomAddBotReq 请求并转发至独立 Room 节点
*/
func (msgRoomAddBotHandler *MsgRoomAddBotHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.RoomAddBotReq) {
	msgRoomAddBotHandler.roomProxyService.HandleRoomAddBot(playerActor, req)
}
