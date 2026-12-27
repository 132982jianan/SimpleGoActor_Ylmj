package manager

import (
	"strings"
	"unicode/utf8"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
	"simplegoactor/server/room/modules/mahjong/util"
)

/*
麻将房间投票解散、管理员强解、房内社交聊天与 AI 调试机器人 Tick 驱动管理器
*/
type RoomDissolveBotManager struct {
	roomPushManager       *RoomPushManager       `inject:""` //广播解散进度、聊天与语音消息
	roomProtoManager      *RoomProtoManager      `inject:""` //组装投票解散进度推送 Protobuf
	roomLifecycleManager  *RoomLifecycleManager  `inject:""` //未开局强解清理房间
	roomPlayManager       *RoomPlayManager       `inject:""` //驱动 AI 机器人换三张、定缺、碰杠胡与出牌
	roomSettlementManager *RoomSettlementManager `inject:""` //投票全票通过或超时触发提前大局结算
}

/*
功能: HandleDissolveStart 开局后任一玩家发起中途投票解散（默认 300 秒超时自动同意）
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleDissolveStart(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomDissolveStartAsk,
) (*rpcpb.RoomDissolveStartAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomDissolveStartAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.NumOfGames == 0 && room.Game == nil {
		return &rpcpb.RoomDissolveStartAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_NOT_BEGAN)}, nil
	}
	seatIdx := util.FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomDissolveStartAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	if room.Dissolve != nil {
		return &rpcpb.RoomDissolveStartAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_DISSOLVE_ALREADY_ACTIVE)}, nil
	}

	timeoutSec := int64(config.Global().DissolveTimeoutSec)
	if timeoutSec <= 0 {
		timeoutSec = 300
	}
	dissolve := &model.DissolveVoteModel{
		InitiatorSeat: seatIdx,
		EndTimeMs:     clock.NowMillis() + timeoutSec*1000,
	}
	dissolve.States[seatIdx] = true
	room.Dissolve = dissolve

	roomDissolveBotManager.roomPushManager.BroadcastToRoom(
		room,
		clientpb.MsgId_ROOM_DISSOLVE_NOTICE_PUSH,
		roomDissolveBotManager.roomProtoManager.BuildDissolveNoticeProto(dissolve),
		define.MahjongSeatNone,
	)
	return &rpcpb.RoomDissolveStartAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleDissolveVote 处理中途投票解散表态（全员同意立即结算大局，任一人拒绝取消解散）
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleDissolveVote(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomDissolveVoteAsk,
) (*rpcpb.RoomDissolveVoteAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomDissolveVoteAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.Dissolve == nil {
		return &rpcpb.RoomDissolveVoteAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_DISSOLVE_NOT_ACTIVE)}, nil
	}
	seatIdx := util.FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomDissolveVoteAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	roomDissolveBotManager.applyDissolveVote(roomActor, seatIdx, ask.GetAgree())
	return &rpcpb.RoomDissolveVoteAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: applyDissolveVote 应用单座位投票表态并判断全票通过或拒绝取消
*/
func (roomDissolveBotManager *RoomDissolveBotManager) applyDissolveVote(roomActor *roomactor.RoomActor, seatIdx int32, agree bool) {
	room := roomActor.State.Room
	if room == nil || room.Dissolve == nil {
		return
	}
	if !agree {
		room.Dissolve = nil
		roomDissolveBotManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DISSOLVE_CANCEL_PUSH, &clientpb.RoomDissolveCancelPush{
			RejectSeat: seatIdx,
		}, define.MahjongSeatNone)
		return
	}

	room.Dissolve.States[seatIdx] = true
	roomDissolveBotManager.roomPushManager.BroadcastToRoom(
		room,
		clientpb.MsgId_ROOM_DISSOLVE_NOTICE_PUSH,
		roomDissolveBotManager.roomProtoManager.BuildDissolveNoticeProto(room.Dissolve),
		define.MahjongSeatNone,
	)

	allAgreed := true
	for i := 0; i < 4; i++ {
		if room.Seats[i].PlayerID != 0 && !room.Dissolve.States[i] {
			allAgreed = false
			break
		}
	}
	if allAgreed {
		roomDissolveBotManager.roomSettlementManager.DoRoundOver(roomActor, true)
	}
}

/*
功能: HandleForceDissolveRoom 处理 Insight 后台管理员强制解散房间指令
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleForceDissolveRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomForceDissolveAsk,
) (*rpcpb.RoomForceDissolveAnswer, error) {
	room := roomDissolveBotManager.roomLifecycleManager.EnsureRoomLoaded(roomActor)
	if room == nil || room.Destroyed {
		return &rpcpb.RoomForceDissolveAnswer{Ok: false, Message: "房间不存在或已解散"}, nil
	}
	reason := strings.TrimSpace(ask.GetReason())
	if reason == "" {
		reason = "管理员强制解散房间"
	}
	roomDissolveBotManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DISMISSED_PUSH, &clientpb.RoomDismissedPush{
		RoomId: room.RoomID,
		Reason: reason,
	}, define.MahjongSeatNone)

	if room.NumOfGames > 0 || room.Game != nil {
		roomDissolveBotManager.roomSettlementManager.DoRoundOver(roomActor, true)
	} else {
		refund := !room.CostPaid && room.CostGems > 0
		roomDissolveBotManager.roomLifecycleManager.DestroyRoomAndCleanup(roomActor, refund, reason, nil)
	}
	return &rpcpb.RoomForceDissolveAnswer{Ok: true, Message: "房间已强制解散"}, nil
}

/*
功能: HandleSendChat 处理房内自由文字聊天并广播全房
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleSendChat(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendChatAsk,
) (*rpcpb.RoomSendChatAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomSendChatAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	seatIdx := util.FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendChatAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	content := strings.TrimSpace(ask.GetContent())
	maxLen := int(config.Global().ChatMaxContentLen)
	if maxLen <= 0 {
		maxLen = 128
	}
	if content == "" || utf8.RuneCountInString(content) > maxLen {
		return &rpcpb.RoomSendChatAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_CONTENT_INVALID)}, nil
	}
	roomDissolveBotManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_CHAT_PUSH, &clientpb.RoomChatPush{
		SenderId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		Content:   content,
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendChatAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleSendQuickChat 处理房内快捷短语聊天并校验 Luban QuickChatConfig 编号
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleSendQuickChat(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendQuickChatAsk,
) (*rpcpb.RoomSendQuickChatAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomSendQuickChatAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	seatIdx := util.FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendQuickChatAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	if config.Tables().TbQuickChatConfig.Get(ask.GetChatId()) == nil {
		return &rpcpb.RoomSendQuickChatAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_QUICK_ID_INVALID)}, nil
	}
	roomDissolveBotManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_QUICK_CHAT_PUSH, &clientpb.RoomQuickChatPush{
		SenderId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		ChatId:    ask.GetChatId(),
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendQuickChatAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleSendEmoji 处理房内表情包广播
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleSendEmoji(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendEmojiAsk,
) (*rpcpb.RoomSendEmojiAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomSendEmojiAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	seatIdx := util.FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendEmojiAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	if ask.GetEmojiId() <= 0 || ask.GetEmojiId() > 32 {
		return &rpcpb.RoomSendEmojiAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_EMOJI_ID_INVALID)}, nil
	}
	roomDissolveBotManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_EMOJI_PUSH, &clientpb.RoomEmojiPush{
		SenderId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		EmojiId:   ask.GetEmojiId(),
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendEmojiAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleSendVoice 处理房内 Web 语音消息广播（校验体积与时长上限）
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleSendVoice(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendVoiceAsk,
) (*rpcpb.RoomSendVoiceAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomSendVoiceAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	seatIdx := util.FindSeatByPlayerID(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendVoiceAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	maxBytes := int(config.Global().VoiceMaxBytes)
	if maxBytes <= 0 {
		maxBytes = 131072
	}
	maxDurationMs := config.Global().VoiceMaxDurationSec * 1000
	if maxDurationMs <= 0 {
		maxDurationMs = 15000
	}
	if len(ask.GetAudioData()) == 0 || len(ask.GetAudioData()) > maxBytes || ask.GetDurationMs() <= 0 || ask.GetDurationMs() > maxDurationMs {
		return &rpcpb.RoomSendVoiceAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_VOICE_INVALID)}, nil
	}
	roomDissolveBotManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_VOICE_PUSH, &clientpb.RoomVoicePush{
		SenderId:   ask.GetPlayerId(),
		SeatIndex:  seatIdx,
		MimeType:   ask.GetMimeType(),
		AudioData:  ask.GetAudioData(),
		DurationMs: ask.GetDurationMs(),
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendVoiceAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleTick 500ms 周期巡检：处理投票解散超时自动同意与 AI 调试机器人拟真决策
*/
func (roomDissolveBotManager *RoomDissolveBotManager) HandleTick(
	roomActor *roomactor.RoomActor,
) (*rpcpb.RoomTickAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomTickAnswer{Ok: true}, nil
	}
	nowMs := clock.NowMillis()

	// 1. 投票解散超时检测 & AI 机器人自动同意投票
	if room.Dissolve != nil {
		if nowMs >= room.Dissolve.EndTimeMs {
			roomDissolveBotManager.roomSettlementManager.DoRoundOver(roomActor, true)
			return &rpcpb.RoomTickAnswer{Ok: true}, nil
		}
		for i := int32(0); i < 4; i++ {
			if room.Seats[i].IsBot && !room.Dissolve.States[i] {
				roomDissolveBotManager.applyDissolveVote(roomActor, i, true)
				if room.Destroyed || room.Dissolve == nil {
					return &rpcpb.RoomTickAnswer{Ok: true}, nil
				}
			}
		}
	}

	// 2. 驱动 AI 调试机器人拟真节流决策（默认 450ms 一步，便于前端看清出牌/碰杠胡过程）
	botDelayMs := int64(450)
	if nowMs-room.LastBotActionMs < botDelayMs {
		return &rpcpb.RoomTickAnswer{Ok: true}, nil
	}
	if roomDissolveBotManager.stepOneBotDecision(roomActor) {
		room.LastBotActionMs = nowMs
	}
	return &rpcpb.RoomTickAnswer{Ok: true}, nil
}

/*
功能: stepOneBotDecision 在当前牌桌状态下执行至多一步 AI 机器人动作（换三张 / 定缺 / 碰杠胡 / 出牌）
*/
func (roomDissolveBotManager *RoomDissolveBotManager) stepOneBotDecision(roomActor *roomactor.RoomActor) bool {
	room := roomActor.State.Room
	game := room.Game
	if game == nil {
		return false
	}

	switch game.Phase {
	case clientpb.RoomPhase_ROOM_PHASE_HUAN_PAI:
		for i := int32(0); i < 4; i++ {
			if !room.Seats[i].IsBot || game.Seats[i].HuanDone {
				continue
			}
			suggested := util.SuggestHuanSanZhang(game.Seats[i].Holds)
			if len(suggested) == 3 {
				roomDissolveBotManager.roomPlayManager.ExecuteHuanSanZhang(room, i, suggested[0], suggested[1], suggested[2])
				return true
			}
		}

	case clientpb.RoomPhase_ROOM_PHASE_DING_QUE:
		for i := int32(0); i < 4; i++ {
			if !room.Seats[i].IsBot || game.Seats[i].DingQueSuit != clientpb.TileSuit_TILE_SUIT_UNSET {
				continue
			}
			suit := util.SuggestDingQueSuit(game.Seats[i].Holds)
			roomDissolveBotManager.roomPlayManager.ExecuteDingQue(room, i, suit)
			return true
		}

	case clientpb.RoomPhase_ROOM_PHASE_PLAYING:
		// 1. 优先响应任意机器人的胡牌操作
		for i := int32(0); i < 4; i++ {
			if room.Seats[i].IsBot && game.Seats[i].CanHu {
				roomDissolveBotManager.roomPlayManager.ExecuteHu(roomActor, i)
				return true
			}
		}
		// 2. 若无其他真人待胡，则响应机器人的杠/碰操作
		if !util.HasAnyOtherSeatCanHu(game, define.MahjongSeatNone) {
			for i := int32(0); i < 4; i++ {
				if !room.Seats[i].IsBot {
					continue
				}
				gs := game.Seats[i]
				if gs.CanGang && len(gs.GangTiles) > 0 {
					roomDissolveBotManager.roomPlayManager.ExecuteGang(roomActor, i, gs.GangTiles[0])
					return true
				}
				if gs.CanPeng {
					roomDissolveBotManager.roomPlayManager.ExecutePeng(room, i)
					return true
				}
			}
		}
		// 3. 若轮到机器人出牌且可出牌，执行启发式出牌
		turnSeat := game.TurnSeat
		if turnSeat >= 0 && turnSeat < 4 && room.Seats[turnSeat].IsBot && game.Seats[turnSeat].CanChuPai {
			discardTile := util.ChooseBotDiscardTile(game.Seats[turnSeat])
			if discardTile >= 0 {
				roomDissolveBotManager.roomPlayManager.ExecuteChuPai(roomActor, turnSeat, discardTile)
				return true
			}
		}
	}
	return false
}
