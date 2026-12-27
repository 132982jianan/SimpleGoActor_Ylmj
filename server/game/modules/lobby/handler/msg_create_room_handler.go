package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
创建私人麻将房间协议处理器
*/
type MsgCreateRoomHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //校验房卡并经 Center 分配独立 Room 节点建房
}

/*
功能: Handle 处理创建私人麻将房间请求
*/
func (msgCreateRoomHandler *MsgCreateRoomHandler) Handle(playerActor *playeractor.PlayerActor, createRoomReq *clientpb.CreateRoomReq) {
	msgCreateRoomHandler.lobbyService.HandleCreateRoom(playerActor, createRoomReq)
}
