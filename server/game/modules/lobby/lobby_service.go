package lobby

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby/manager"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
大厅与战绩回放领域对外唯一服务入口
*/
type LobbyService struct {
	lobbyManager *manager.LobbyManager `inject:""` //执行余额刷新、创房预扣房卡、进房寻址、断线重连与战绩回放查询
}

/*
功能: HandleGetPlayerStatus 刷新玩家余额与当前房号
*/
func (lobbyService *LobbyService) HandleGetPlayerStatus(playerActor *playeractor.PlayerActor) {
	lobbyService.lobbyManager.HandleGetPlayerStatus(playerActor)
}

/*
功能: HandleCreateRoom 创建私人麻将房间
*/
func (lobbyService *LobbyService) HandleCreateRoom(playerActor *playeractor.PlayerActor, req *clientpb.CreateRoomReq) {
	lobbyService.lobbyManager.HandleCreateRoom(playerActor, req)
}

/*
功能: HandleEnterRoom 加入私人麻将房间
*/
func (lobbyService *LobbyService) HandleEnterRoom(playerActor *playeractor.PlayerActor, req *clientpb.EnterRoomReq) {
	lobbyService.lobbyManager.HandleEnterRoom(playerActor, req)
}

/*
功能: HandleReconnectRoom 断线重连恢复房间
*/
func (lobbyService *LobbyService) HandleReconnectRoom(playerActor *playeractor.PlayerActor, req *clientpb.ReconnectRoomReq) {
	lobbyService.lobbyManager.HandleReconnectRoom(playerActor, req)
}

/*
功能: HandleGetHistoryList 查询大局历史战绩列表
*/
func (lobbyService *LobbyService) HandleGetHistoryList(playerActor *playeractor.PlayerActor) {
	lobbyService.lobbyManager.HandleGetHistoryList(playerActor)
}

/*
功能: HandleGetRoomGames 查询房间内各小局战绩列表
*/
func (lobbyService *LobbyService) HandleGetRoomGames(playerActor *playeractor.PlayerActor, req *clientpb.GetRoomGamesReq) {
	lobbyService.lobbyManager.HandleGetRoomGames(playerActor, req)
}

/*
功能: HandleGetGameReplay 查询指定小局录像回放详情
*/
func (lobbyService *LobbyService) HandleGetGameReplay(playerActor *playeractor.PlayerActor, req *clientpb.GetGameReplayReq) {
	lobbyService.lobbyManager.HandleGetGameReplay(playerActor, req)
}
