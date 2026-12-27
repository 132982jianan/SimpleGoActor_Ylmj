package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
加入私人麻将房间协议处理器
*/
type MsgEnterRoomHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //寻址目标 Room 节点并跨节点加入房间
}

/*
功能: Handle 处理加入私人房间请求
*/
func (msgEnterRoomHandler *MsgEnterRoomHandler) Handle(playerActor *playeractor.PlayerActor, enterRoomReq *clientpb.EnterRoomReq) {
	msgEnterRoomHandler.lobbyService.HandleEnterRoom(playerActor, enterRoomReq)
}
