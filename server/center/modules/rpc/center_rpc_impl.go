package rpc

import (
	"context"
	"log/slog"

	"google.golang.org/grpc"

	"simplegoactor/server/center/modules/onlineroute"
	"simplegoactor/server/center/modules/roomdir"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/rpcpb"
	commonrpc "simplegoactor/server/common/rpc"
)

const globalClockDocID = "global_clock" //全局逻辑时钟 MongoDB 唯一主键

/*
Center 全局协调服对外 gRPC 接口实现（6 位房号目录、全服在线路由与逻辑时钟广播）
*/
type CenterRpcImpl struct {
	rpcpb.UnimplementedCenterRpcServiceServer                                   //gRPC 生成的默认未实现服务基类
	roomDirectoryService                      *roomdir.RoomDirectoryService     `inject:""` //处理房间号分配、查询、释放与活跃房分页
	onlineRouteService                        *onlineroute.OnlineRouteService   `inject:""` //处理全服在线路由与跨 Game 顶号查询
}

/*
功能: Name 返回服务名称
*/
func (centerRpcImpl *CenterRpcImpl) Name() string {
	return "CenterRpcImpl"
}

/*
功能: Order 返回业务服务启动优先级
*/
func (centerRpcImpl *CenterRpcImpl) Order() int {
	return di.OrderBusiness
}

/*
功能: Init 启动时从 MongoDB 恢复全集群逻辑时钟偏移量
*/
func (centerRpcImpl *CenterRpcImpl) Init() error {
	if mongo.Db.DbGlobalClock != nil {
		clockDoc, err := mongo.Db.DbGlobalClock.FindOne(globalClockDocID)
		if err == nil && clockDoc != nil {
			clock.SetOffsetMillis(clockDoc.OffsetMillis)
			slog.Info("restored global logical clock offset from mongodb", "offsetMs", clockDoc.OffsetMillis)
		}
	}
	return nil
}

/*
功能: Start 无额外动作
*/
func (centerRpcImpl *CenterRpcImpl) Start() error {
	return nil
}

/*
功能: Stop 无额外动作
*/
func (centerRpcImpl *CenterRpcImpl) Stop() error {
	return nil
}

/*
功能: RegisterGRPC 向公共 gRPC 服务器注册 CenterRpcService
*/
func (centerRpcImpl *CenterRpcImpl) RegisterGRPC(grpcServer *grpc.Server) {
	rpcpb.RegisterCenterRpcServiceServer(grpcServer, centerRpcImpl)
}

/*
功能: AllocRoom 分配全局唯一 6 位房间号并挑选低负载 Room 节点
*/
func (centerRpcImpl *CenterRpcImpl) AllocRoom(_ context.Context, ask *rpcpb.CenterAllocRoomAsk) (*rpcpb.CenterAllocRoomAnswer, error) {
	return centerRpcImpl.roomDirectoryService.CallRoomDirectoryActorAllocRoom(ask)
}

/*
功能: QueryRoomRoute 查询 6 位房间号所在独立 Room 节点
*/
func (centerRpcImpl *CenterRpcImpl) QueryRoomRoute(_ context.Context, ask *rpcpb.CenterQueryRoomRouteAsk) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	return centerRpcImpl.roomDirectoryService.CallRoomDirectoryActorQueryRoomRoute(ask)
}

/*
功能: ReleaseRoomRoute 释放已销毁房间路由
*/
func (centerRpcImpl *CenterRpcImpl) ReleaseRoomRoute(_ context.Context, ask *rpcpb.CenterReleaseRoomRouteAsk) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	return centerRpcImpl.roomDirectoryService.CallRoomDirectoryActorReleaseRoomRoute(ask)
}

/*
功能: ListActiveRooms 分页返回全服活跃房间目录
*/
func (centerRpcImpl *CenterRpcImpl) ListActiveRooms(_ context.Context, ask *rpcpb.CenterListActiveRoomsAsk) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	return centerRpcImpl.roomDirectoryService.CallRoomDirectoryActorListActiveRooms(ask)
}

/*
功能: RegisterOnlinePlayer 登记玩家在线占位并返回旧在线连接供互踢
*/
func (centerRpcImpl *CenterRpcImpl) RegisterOnlinePlayer(_ context.Context, ask *rpcpb.CenterRegisterOnlineAsk) (*rpcpb.CenterRegisterOnlineAnswer, error) {
	return centerRpcImpl.onlineRouteService.CallOnlineRouteActorRegister(ask)
}

/*
功能: UnregisterOnlinePlayer 注销玩家在线占位
*/
func (centerRpcImpl *CenterRpcImpl) UnregisterOnlinePlayer(_ context.Context, ask *rpcpb.CenterUnregisterOnlineAsk) (*rpcpb.CenterUnregisterOnlineAnswer, error) {
	return centerRpcImpl.onlineRouteService.CallOnlineRouteActorUnregister(ask)
}

/*
功能: QueryOnlinePlayer 查询玩家当前所在 Game 节点
*/
func (centerRpcImpl *CenterRpcImpl) QueryOnlinePlayer(_ context.Context, ask *rpcpb.CenterQueryOnlineAsk) (*rpcpb.CenterQueryOnlineAnswer, error) {
	return centerRpcImpl.onlineRouteService.CallOnlineRouteActorQuery(ask)
}

/*
功能: SyncClockAdvance 管理员调整全集群逻辑时钟偏移量、落盘并异步广播至全部在线 Game 节点
*/
func (centerRpcImpl *CenterRpcImpl) SyncClockAdvance(_ context.Context, ask *rpcpb.CenterSyncClockAdvanceAsk) (*rpcpb.CenterSyncClockAdvanceAnswer, error) {
	var newOffset int64
	if ask.GetResetZero() {
		newOffset = 0
	} else {
		newOffset = clock.OffsetMillis() + ask.GetDeltaMs()
	}
	clock.SetOffsetMillis(newOffset)

	if mongo.Db.DbGlobalClock != nil {
		_ = mongo.Db.DbGlobalClock.Replace(globalClockDocID, &db.DbGlobalClock{
			ID:           globalClockDocID,
			OffsetMillis: newOffset,
			UpdatedAt:    clock.NowMillis(),
		})
	}
	commonrpc.BroadcastGames(rpcpb.GameRpcServiceClient.SyncClockOffset, &rpcpb.GameSyncClockOffsetAsk{
		OffsetMs: newOffset,
	})
	return &rpcpb.CenterSyncClockAdvanceAnswer{
		Ok:           true,
		OffsetMs:     newOffset,
		ServerTimeMs: clock.NowMillis(),
	}, nil
}

/*
功能: GetClockOffset 返回集群当前全局逻辑时钟偏移与时间戳
*/
func (centerRpcImpl *CenterRpcImpl) GetClockOffset(_ context.Context, _ *rpcpb.CenterGetClockOffsetAsk) (*rpcpb.CenterGetClockOffsetAnswer, error) {
	return &rpcpb.CenterGetClockOffsetAnswer{
		OffsetMs:     clock.OffsetMillis(),
		ServerTimeMs: clock.NowMillis(),
	}, nil
}
