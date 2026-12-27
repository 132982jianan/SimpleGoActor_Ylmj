package rpc

import (
	"context"

	"google.golang.org/grpc"
	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/game/modules/account"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
	sessionactor "simplegoactor/server/game/modules/session/actor"
)

/*
Game 接入与大厅逻辑服对外 gRPC 接口实现（跨节点顶号、Room 推包、退房回调、后台充卡与节点监控）
*/
type GameRpcImpl struct {
	rpcpb.UnimplementedGameRpcServiceServer                         //gRPC 生成的默认未实现服务基类
	appConfig                               *config.AppConfig       `inject:""` //读取本 Game 节点槽位 ID
	actorManager                            *actor.ActorManager     `inject:""` //统计本节点活跃 SessionActor 与 PlayerActor 数量
	accountService                          *account.AccountService `inject:""` //执行跨节点顶号或管理踢下线
	playerService                           *player.PlayerService   `inject:""` //转发 Room 推包、房间结束回调与后台充卡入账
}

/*
功能: RegisterGRPC 向公共 gRPC 服务器注册 GameRpcService
*/
func (gameRpcImpl *GameRpcImpl) RegisterGRPC(grpcServer *grpc.Server) {
	rpcpb.RegisterGameRpcServiceServer(grpcServer, gameRpcImpl)
}

/*
功能: KickPlayer 处理跨 Game 节点顶号互踢或 Insight 管理员强制踢下线
*/
func (gameRpcImpl *GameRpcImpl) KickPlayer(_ context.Context, ask *rpcpb.GameKickPlayerAsk) (*rpcpb.GameKickPlayerAnswer, error) {
	if ask.GetAccountKey() != "" {
		_, _ = gameRpcImpl.accountService.CallAccountActorKick(ask.GetAccountKey(), &rpcpb.AccountKickInternalAsk{
			TargetSessionId: ask.GetSessionId(),
			LogoutReason:    ask.GetLogoutReason(),
			Message:         ask.GetMessage(),
		})
	} else if ask.GetSessionId() > 0 {
		_ = actor.PostProto(sessionactor.SessionActorID{SessionID: ask.GetSessionId()}, &rpcpb.SessionForceCloseAsk{
			LogoutReason: ask.GetLogoutReason(),
			Message:      ask.GetMessage(),
		})
	}
	return &rpcpb.GameKickPlayerAnswer{Ok: true, Message: "ok"}, nil
}

/*
功能: PushClientMsg 将 Room 节点或后台发来的下行协议字节投递给本节点指定在线玩家或全员广播
*/
func (gameRpcImpl *GameRpcImpl) PushClientMsg(_ context.Context, ask *rpcpb.GamePushClientMsgAsk) (*rpcpb.GamePushClientMsgAnswer, error) {
	if ask.GetBroadcast() {
		count := gameRpcImpl.playerService.BroadcastPlayerActorPushRaw(ask.GetMsgId(), ask.GetBody())
		return &rpcpb.GamePushClientMsgAnswer{Ok: true, PushedCount: count}, nil
	}
	pushed := int32(0)
	for _, targetPlayerID := range ask.GetPlayerIds() {
		if targetPlayerID <= 0 {
			continue
		}
		gameRpcImpl.playerService.PostPlayerActorPushRaw(targetPlayerID, ask.GetMsgId(), ask.GetBody())
		pushed++
	}
	return &rpcpb.GamePushClientMsgAnswer{Ok: true, PushedCount: pushed}, nil
}

/*
功能: NotifyRoomEnded 接收 Room 节点异步回调，清理玩家活跃房号、退还房卡并追加大局战绩
*/
func (gameRpcImpl *GameRpcImpl) NotifyRoomEnded(_ context.Context, ask *rpcpb.GameNotifyRoomEndedAsk) (*rpcpb.GameNotifyRoomEndedAnswer, error) {
	if ask.GetPlayerId() > 0 {
		gameRpcImpl.playerService.PostPlayerActorRoomEnded(ask.GetPlayerId(), &rpcpb.PlayerRoomEndedAsk{
			RoomId:            ask.GetRoomId(),
			RefundGems:        ask.GetRefundGems(),
			RefundReason:      ask.GetRefundReason(),
			HistorySummaryRaw: ask.GetHistorySummaryRaw(),
		})
	}
	return &rpcpb.GameNotifyRoomEndedAnswer{Ok: true}, nil
}

/*
功能: ModifyPlayerCurrency 接收 Insight 后台对在线玩家的房卡/金币调整指令并交由 PlayerActor 串行入账
*/
func (gameRpcImpl *GameRpcImpl) ModifyPlayerCurrency(_ context.Context, ask *rpcpb.GameModifyPlayerCurrencyAsk) (*rpcpb.GameModifyPlayerCurrencyAnswer, error) {
	ans, err := gameRpcImpl.playerService.CallPlayerActorModifyCurrency(ask.GetPlayerId(), &rpcpb.PlayerModifyCurrencyAsk{
		GemsDelta:  ask.GetGemsDelta(),
		CoinsDelta: ask.GetCoinsDelta(),
		Operator:   ask.GetOperator(),
		Reason:     ask.GetReason(),
	})
	if err != nil || ans == nil {
		return &rpcpb.GameModifyPlayerCurrencyAnswer{Ok: false, Message: "在线玩家调度失败"}, nil
	}
	return &rpcpb.GameModifyPlayerCurrencyAnswer{
		Ok:       ans.GetOk(),
		Message:  ans.GetMessage(),
		NewGems:  ans.GetNewGems(),
		NewCoins: ans.GetNewCoins(),
	}, nil
}

/*
功能: SyncClockOffset 同步集群最新逻辑时钟偏移量并广播给本节点全体在线玩家
*/
func (gameRpcImpl *GameRpcImpl) SyncClockOffset(_ context.Context, ask *rpcpb.GameSyncClockOffsetAsk) (*rpcpb.GameSyncClockOffsetAnswer, error) {
	clock.SetOffsetMillis(ask.GetOffsetMs())
	nowMs := clock.NowMillis()
	if bodyBytes, err := proto.Marshal(&clientpb.ClockSyncPush{
		ServerTimeMs: nowMs,
		OffsetMs:     ask.GetOffsetMs(),
	}); err == nil {
		gameRpcImpl.playerService.BroadcastPlayerActorPushRaw(int32(clientpb.MsgId_CLOCK_SYNC_PUSH), bodyBytes)
	}
	return &rpcpb.GameSyncClockOffsetAnswer{Ok: true, ServerTimeMs: nowMs}, nil
}

/*
功能: GetNodeStats 返回本 Game 节点在线会话数与活跃玩家数（供 Portal 负载分配与 Insight 监控）
*/
func (gameRpcImpl *GameRpcImpl) GetNodeStats(_ context.Context, _ *rpcpb.GameGetNodeStatsAsk) (*rpcpb.GameGetNodeStatsAnswer, error) {
	return &rpcpb.GameGetNodeStatsAnswer{
		NodeId:         gameRpcImpl.appConfig.Node.ID,
		OnlineSessions: int32(actor.ActiveCountWith[sessionactor.SessionActorID](gameRpcImpl.actorManager)),
		OnlinePlayers:  int32(actor.ActiveCountWith[playeractor.PlayerActorID](gameRpcImpl.actorManager)),
		ServerTimeMs:   clock.NowMillis(),
	}, nil
}

/*
功能: GmGetPlayerSummary 查询在线玩家实时内存摘要（供 Insight 后台只读展示）
*/
func (gameRpcImpl *GameRpcImpl) GmGetPlayerSummary(_ context.Context, ask *rpcpb.GameGmGetPlayerSummaryAsk) (*rpcpb.GameGmGetPlayerSummaryAnswer, error) {
	ans, err := gameRpcImpl.playerService.CallPlayerActorGetSummary(ask.GetPlayerId())
	if err != nil || ans == nil || !ans.GetOk() {
		return &rpcpb.GameGmGetPlayerSummaryAnswer{Ok: false}, nil
	}
	return &rpcpb.GameGmGetPlayerSummaryAnswer{
		Ok:            true,
		PlayerId:      ans.GetPlayerId(),
		AccountKey:    ans.GetAccountKey(),
		Nickname:      ans.GetNickname(),
		Sex:           ans.GetSex(),
		Coins:         ans.GetCoins(),
		Gems:          ans.GetGems(),
		CurrentRoomId: ans.GetCurrentRoomId(),
		Online:        ans.GetOnline(),
		UpdatedAt:     ans.GetUpdatedAt(),
	}, nil
}
