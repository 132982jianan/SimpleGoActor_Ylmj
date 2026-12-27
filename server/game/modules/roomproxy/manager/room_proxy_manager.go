package manager

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
Game -> 独立 Room 节点牌桌指令代理管理器（在 PlayerActor 内校验在房路由并转发 gRPC）
*/
type RoomProxyManager struct {
	playerService *player.PlayerService `inject:""` //向在线玩家回发指令响应与同步落盘离房状态
}

/*
功能: resolveRoomRoute 解析玩家当前所在房间号与目标 Room 节点 ID（缓存缺失时自动向 Center 寻址补全）
*/
func (roomProxyManager *RoomProxyManager) resolveRoomRoute(playerActor *playeractor.PlayerActor) (string, int32, clientpb.ErrorCode) {
	playerModel := playerActor.State.Player
	roomID := playerModel.Doc.CurrentRoomID
	if roomID == "" {
		return "", 0, clientpb.ErrorCode_LOBBY_NOT_IN_ROOM
	}
	if playerModel.ActiveRoomNodeID > 0 {
		return roomID, playerModel.ActiveRoomNodeID, clientpb.ErrorCode_ERROR_CODE_OK
	}
	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{
		RoomId: roomID,
	})
	if err != nil || routeAns == nil {
		return "", 0, clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
	}
	if !routeAns.GetFound() {
		playerModel.Doc.CurrentRoomID = ""
		playerModel.ActiveRoomNodeID = 0
		playerModel.Dirty = true
		roomProxyManager.playerService.SavePlayerNow(playerActor)
		return "", 0, clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND
	}
	playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
	return roomID, routeAns.GetRoomNodeId(), clientpb.ErrorCode_ERROR_CODE_OK
}

/*
功能: HandleRoomReady 转发玩家准备指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomReady(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_READY_RESP, &clientpb.RoomReadyResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Ready, &rpcpb.RoomReadyAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_READY_RESP, &clientpb.RoomReadyResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomHuanPai 转发换三张选牌指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomHuanPai(playerActor *playeractor.PlayerActor, req *clientpb.RoomHuanPaiReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_HUAN_PAI_RESP, &clientpb.RoomHuanPaiResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.HuanSanZhang, &rpcpb.RoomHuanSanZhangAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Tile1:    req.GetTile1(),
		Tile2:    req.GetTile2(),
		Tile3:    req.GetTile3(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_HUAN_PAI_RESP, &clientpb.RoomHuanPaiResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomDingQue 转发定缺指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomDingQue(playerActor *playeractor.PlayerActor, req *clientpb.RoomDingQueReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DING_QUE_RESP, &clientpb.RoomDingQueResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.DingQue, &rpcpb.RoomDingQueAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Suit:     int32(req.GetSuit()),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DING_QUE_RESP, &clientpb.RoomDingQueResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomChuPai 转发玩家出牌指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomChuPai(playerActor *playeractor.PlayerActor, req *clientpb.RoomChuPaiReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHU_PAI_RESP, &clientpb.RoomChuPaiResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.ChuPai, &rpcpb.RoomChuPaiAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Tile:     req.GetTile(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHU_PAI_RESP, &clientpb.RoomChuPaiResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomPeng 转发玩家碰牌指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomPeng(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_PENG_RESP, &clientpb.RoomPengResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Peng, &rpcpb.RoomPengAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_PENG_RESP, &clientpb.RoomPengResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomGang 转发玩家杠牌指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomGang(playerActor *playeractor.PlayerActor, req *clientpb.RoomGangReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GANG_RESP, &clientpb.RoomGangResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Gang, &rpcpb.RoomGangAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Tile:     req.GetTile(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GANG_RESP, &clientpb.RoomGangResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomHu 转发玩家胡牌指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomHu(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_HU_RESP, &clientpb.RoomHuResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Hu, &rpcpb.RoomHuAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_HU_RESP, &clientpb.RoomHuResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomGuo 转发玩家过牌指令至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomGuo(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GUO_RESP, &clientpb.RoomGuoResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Guo, &rpcpb.RoomGuoAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GUO_RESP, &clientpb.RoomGuoResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomLeave 转发未开局非房主退房指令并同步清理玩家活跃房号
*/
func (roomProxyManager *RoomProxyManager) HandleRoomLeave(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_LEAVE_RESP, &clientpb.RoomLeaveResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.LeaveRoom, &rpcpb.RoomLeaveAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	code := resolveRpcErrorCode(err, ans)
	if code == clientpb.ErrorCode_ERROR_CODE_OK {
		playerActor.State.Player.Doc.CurrentRoomID = ""
		playerActor.State.Player.ActiveRoomNodeID = 0
		playerActor.State.Player.Dirty = true
		roomProxyManager.playerService.SavePlayerNow(playerActor)
	}
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_LEAVE_RESP, &clientpb.RoomLeaveResp{Code: code})
}

/*
功能: HandleRoomDismiss 转发未开局房主直接解散房间指令
*/
func (roomProxyManager *RoomProxyManager) HandleRoomDismiss(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DISMISS_RESP, &clientpb.RoomDismissResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.DismissRoom, &rpcpb.RoomDismissAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DISMISS_RESP, &clientpb.RoomDismissResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomDissolveStart 转发开局后发起中途投票解散指令
*/
func (roomProxyManager *RoomProxyManager) HandleRoomDissolveStart(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DISSOLVE_START_RESP, &clientpb.RoomDissolveStartResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.DissolveStart, &rpcpb.RoomDissolveStartAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DISSOLVE_START_RESP, &clientpb.RoomDissolveStartResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomDissolveVote 转发投票解散表态指令
*/
func (roomProxyManager *RoomProxyManager) HandleRoomDissolveVote(playerActor *playeractor.PlayerActor, req *clientpb.RoomDissolveVoteReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DISSOLVE_VOTE_RESP, &clientpb.RoomDissolveVoteResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.DissolveVote, &rpcpb.RoomDissolveVoteAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Agree:    req.GetAgree(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_DISSOLVE_VOTE_RESP, &clientpb.RoomDissolveVoteResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomAddBot 转发未开局房主添加 AI 调试机器人指令
*/
func (roomProxyManager *RoomProxyManager) HandleRoomAddBot(playerActor *playeractor.PlayerActor, req *clientpb.RoomAddBotReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_ADD_BOT_RESP, &clientpb.RoomAddBotResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.AddBot, &rpcpb.RoomAddBotAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		FillAll:  req.GetFillAll(),
	})
	addedCount := int32(0)
	if ans != nil {
		addedCount = ans.GetAddedCount()
	}
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_ADD_BOT_RESP, &clientpb.RoomAddBotResp{
		Code:       resolveRpcErrorCode(err, ans),
		AddedCount: addedCount,
	})
}

/*
功能: HandleRoomRemoveBot 转发未开局房主移除 AI 调试机器人指令
*/
func (roomProxyManager *RoomProxyManager) HandleRoomRemoveBot(playerActor *playeractor.PlayerActor, req *clientpb.RoomRemoveBotReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_REMOVE_BOT_RESP, &clientpb.RoomRemoveBotResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.RemoveBot, &rpcpb.RoomRemoveBotAsk{
		RoomId:    roomID,
		PlayerId:  playerActor.ID.PlayerID,
		RemoveAll: req.GetRemoveAll(),
		SeatIndex: req.GetSeatIndex(),
	})
	removedCount := int32(0)
	if ans != nil {
		removedCount = ans.GetRemovedCount()
	}
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_REMOVE_BOT_RESP, &clientpb.RoomRemoveBotResp{
		Code:         resolveRpcErrorCode(err, ans),
		RemovedCount: removedCount,
	})
}

/*
功能: HandleRoomChat 转发房内自由文字聊天至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomChatReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHAT_RESP, &clientpb.RoomChatResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendChat, &rpcpb.RoomSendChatAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Content:  req.GetContent(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHAT_RESP, &clientpb.RoomChatResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomQuickChat 转发房内快捷短语聊天至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomQuickChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomQuickChatReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_QUICK_CHAT_RESP, &clientpb.RoomQuickChatResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendQuickChat, &rpcpb.RoomSendQuickChatAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		ChatId:   req.GetChatId(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_QUICK_CHAT_RESP, &clientpb.RoomQuickChatResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomEmoji 转发房内表情包至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomEmoji(playerActor *playeractor.PlayerActor, req *clientpb.RoomEmojiReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_EMOJI_RESP, &clientpb.RoomEmojiResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendEmoji, &rpcpb.RoomSendEmojiAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		EmojiId:  req.GetEmojiId(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_EMOJI_RESP, &clientpb.RoomEmojiResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
功能: HandleRoomVoice 转发房内 Web 语音消息至 RoomActor
*/
func (roomProxyManager *RoomProxyManager) HandleRoomVoice(playerActor *playeractor.PlayerActor, req *clientpb.RoomVoiceReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_VOICE_RESP, &clientpb.RoomVoiceResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendVoice, &rpcpb.RoomSendVoiceAsk{
		RoomId:     roomID,
		PlayerId:   playerActor.ID.PlayerID,
		MimeType:   req.GetMimeType(),
		AudioData:  req.GetAudioData(),
		DurationMs: req.GetDurationMs(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_VOICE_RESP, &clientpb.RoomVoiceResp{
		Code: resolveRpcErrorCode(err, ans),
	})
}

/*
带错误码的 RPC 响应提取接口
*/
type errorCodeCarrier interface {
	GetErrorCode() int32
}

/*
功能: resolveRpcErrorCode 统一转换 Room gRPC 调用结果与错误码
*/
func resolveRpcErrorCode(rpcErr error, answer errorCodeCarrier) clientpb.ErrorCode {
	if rpcErr != nil || answer == nil {
		return clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
	}
	return clientpb.ErrorCode(answer.GetErrorCode())
}
