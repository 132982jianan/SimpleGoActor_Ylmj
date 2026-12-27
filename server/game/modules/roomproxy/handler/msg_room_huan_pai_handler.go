package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
换三张选牌协议处理器
*/
type MsgRoomHuanPaiHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //将客户端牌桌与房内聊天指令代理转发至目标独立 Room 节点
}

/*
功能: Handle 处理客户端 RoomHuanPaiReq 请求并转发至独立 Room 节点
*/
func (msgRoomHuanPaiHandler *MsgRoomHuanPaiHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.RoomHuanPaiReq) {
	msgRoomHuanPaiHandler.roomProxyService.HandleRoomHuanPai(playerActor, req)
}
