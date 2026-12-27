package manager

import (
	"fmt"
	"math/rand/v2"
	"sort"
	"strings"

	"simplegoactor/server/center/modules/roomdir/actor"
	"simplegoactor/server/center/modules/roomdir/model"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/etcd"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
)

/*
全局房间目录管理器，在唯一 RoomDirectoryActor 内无锁串行管理 6 位房号分配、负载选房与路由回收
*/
type RoomDirectoryManager struct {
}

/*
功能: ensureLoaded 首次访问时初始化内存路由表并从 MongoDB db_room 恢复尚未完结的活跃房间路由
*/
func (roomDirectoryManager *RoomDirectoryManager) ensureLoaded(roomDirectoryActor *actor.RoomDirectoryActor) {
	if roomDirectoryActor.State.RoomID2RouteMap == nil {
		roomDirectoryActor.State.RoomID2RouteMap = make(map[string]*model.RoomRouteEntry)
	}
	if roomDirectoryActor.State.Node2RoomCount == nil {
		roomDirectoryActor.State.Node2RoomCount = make(map[int32]int32)
	}
	if roomDirectoryActor.State.Loaded {
		return
	}
	roomDirectoryActor.State.Loaded = true

	if mongo.Db.DbRoom == nil {
		return
	}
	docs, err := mongo.Db.DbRoom.FindMany(mongo.All[db.DbRoom](), mongo.Sort[db.DbRoom]{}, 10000)
	if err != nil {
		return
	}
	for _, doc := range docs {
		if doc.RoomID == "" {
			continue
		}
		entry := &model.RoomRouteEntry{
			RoomID:     doc.RoomID,
			RoomUUID:   doc.RoomUUID,
			RoomNodeID: doc.RoomNodeID,
			GameType:   doc.Conf.GameType,
			CreatorID:  doc.Conf.CreatorID,
			CreatedAt:  doc.CreateTime * 1000,
		}
		roomDirectoryActor.State.RoomID2RouteMap[entry.RoomID] = entry
		if entry.RoomNodeID > 0 {
			roomDirectoryActor.State.Node2RoomCount[entry.RoomNodeID]++
		}
	}
}

/*
功能: HandleAllocRoom 串行生成不重复的 6 位数字房间号并挑选房间数最少的健康 Room 节点
*/
func (roomDirectoryManager *RoomDirectoryManager) HandleAllocRoom(
	roomDirectoryActor *actor.RoomDirectoryActor,
	allocAsk *rpcpb.CenterAllocRoomAsk,
) (*rpcpb.CenterAllocRoomAnswer, error) {
	// 1. 懒加载历史活跃房间路由表并拉取当前健康在线 Room 节点列表
	roomDirectoryManager.ensureLoaded(roomDirectoryActor)
	healthyRooms := rpc.ListHealthyNodes(etcd.NodeKindRoom)
	if len(healthyRooms) == 0 {
		return &rpcpb.CenterAllocRoomAnswer{
			Ok:        false,
			ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE),
		}, nil
	}

	// 2. 选取当前房间负载最低的健康 Room 节点
	chosenNodeID := healthyRooms[0].RoutingID()
	bestLoad := roomDirectoryActor.State.Node2RoomCount[chosenNodeID]
	for _, roomNode := range healthyRooms[1:] {
		nodeID := roomNode.RoutingID()
		if load := roomDirectoryActor.State.Node2RoomCount[nodeID]; load < bestLoad {
			bestLoad = load
			chosenNodeID = nodeID
		}
	}

	// 3. 生成全局唯一的 6 位数字房间号（最多尝试 128 次避免碰撞）
	roomIDLen := int(config.Global().RoomIdLength)
	if roomIDLen <= 0 {
		roomIDLen = 6
	}
	var roomID string
	for attempt := 0; attempt < 128; attempt++ {
		candidate := generateNumericRoomID(roomIDLen)
		if _, exists := roomDirectoryActor.State.RoomID2RouteMap[candidate]; !exists {
			roomID = candidate
			break
		}
	}
	if roomID == "" {
		return &rpcpb.CenterAllocRoomAnswer{
			Ok:        false,
			ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE),
		}, nil
	}

	// 4. 登记活跃房间路由并递增目标 Room 节点负载计数
	nowMs := clock.NowMillis()
	roomUUID := fmt.Sprintf("%d%s", nowMs, roomID)
	entry := &model.RoomRouteEntry{
		RoomID:     roomID,
		RoomUUID:   roomUUID,
		RoomNodeID: chosenNodeID,
		GameType:   allocAsk.GetGameType(),
		CreatorID:  allocAsk.GetCreatorId(),
		CreatedAt:  nowMs,
	}
	roomDirectoryActor.State.RoomID2RouteMap[roomID] = entry
	roomDirectoryActor.State.Node2RoomCount[chosenNodeID]++

	return &rpcpb.CenterAllocRoomAnswer{
		Ok:         true,
		RoomId:     roomID,
		RoomUuid:   roomUUID,
		RoomNodeId: chosenNodeID,
	}, nil
}

/*
功能: HandleQueryRoomRoute 查询指定 6 位房间号当前承载的独立 Room 节点（原节点宕机时自动重选健康 Room 节点供 DB 恢复）
*/
func (roomDirectoryManager *RoomDirectoryManager) HandleQueryRoomRoute(
	roomDirectoryActor *actor.RoomDirectoryActor,
	queryAsk *rpcpb.CenterQueryRoomRouteAsk,
) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	// 1. 懒加载路由表并先查内存活跃映射
	roomDirectoryManager.ensureLoaded(roomDirectoryActor)
	roomID := strings.TrimSpace(queryAsk.GetRoomId())
	if roomID == "" {
		return &rpcpb.CenterQueryRoomRouteAnswer{Found: false}, nil
	}

	entry, exists := roomDirectoryActor.State.RoomID2RouteMap[roomID]
	if !exists && mongo.Db.DbRoom != nil {
		// 2. 内存未命中时兜底查询 MongoDB db_room 兼容重启恢复场景
		schema := mongo.Schema[db.DbRoom]()
		roomDoc, err := mongo.Db.DbRoom.FindFirst(mongo.Eq(schema, &schema.RoomID, roomID))
		if err == nil && roomDoc != nil {
			entry = &model.RoomRouteEntry{
				RoomID:     roomDoc.RoomID,
				RoomUUID:   roomDoc.RoomUUID,
				RoomNodeID: roomDoc.RoomNodeID,
				GameType:   roomDoc.Conf.GameType,
				CreatorID:  roomDoc.Conf.CreatorID,
				CreatedAt:  roomDoc.CreateTime * 1000,
			}
			roomDirectoryActor.State.RoomID2RouteMap[roomID] = entry
			if entry.RoomNodeID > 0 {
				roomDirectoryActor.State.Node2RoomCount[entry.RoomNodeID]++
			}
			exists = true
		}
	}
	if !exists || entry == nil {
		return &rpcpb.CenterQueryRoomRouteAnswer{Found: false}, nil
	}

	// 3. 若原承载 Room 节点已离线，则自动漂移至健康 Room 节点以支持从 db_room 续局恢复
	if _, alive := rpc.GetHealthyRoomNode(entry.RoomNodeID); !alive {
		healthyRooms := rpc.ListHealthyNodes(etcd.NodeKindRoom)
		if len(healthyRooms) > 0 {
			oldNodeID := entry.RoomNodeID
			if roomDirectoryActor.State.Node2RoomCount[oldNodeID] > 0 {
				roomDirectoryActor.State.Node2RoomCount[oldNodeID]--
			}
			newNodeID := healthyRooms[0].RoutingID()
			entry.RoomNodeID = newNodeID
			roomDirectoryActor.State.Node2RoomCount[newNodeID]++
		}
	}

	return &rpcpb.CenterQueryRoomRouteAnswer{
		Found:      true,
		RoomId:     entry.RoomID,
		RoomUuid:   entry.RoomUUID,
		RoomNodeId: entry.RoomNodeID,
		GameType:   entry.GameType,
	}, nil
}

/*
功能: HandleReleaseRoomRoute 房间销毁后释放 6 位房间号路由并扣减对应 Room 节点负载计数
*/
func (roomDirectoryManager *RoomDirectoryManager) HandleReleaseRoomRoute(
	roomDirectoryActor *actor.RoomDirectoryActor,
	releaseAsk *rpcpb.CenterReleaseRoomRouteAsk,
) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	roomDirectoryManager.ensureLoaded(roomDirectoryActor)
	roomID := strings.TrimSpace(releaseAsk.GetRoomId())
	entry, exists := roomDirectoryActor.State.RoomID2RouteMap[roomID]
	if !exists || entry == nil {
		return &rpcpb.CenterReleaseRoomRouteAnswer{Ok: true}, nil
	}
	if releaseAsk.GetRoomUuid() != "" && entry.RoomUUID != releaseAsk.GetRoomUuid() {
		return &rpcpb.CenterReleaseRoomRouteAnswer{Ok: true}, nil
	}
	delete(roomDirectoryActor.State.RoomID2RouteMap, roomID)
	if roomDirectoryActor.State.Node2RoomCount[entry.RoomNodeID] > 0 {
		roomDirectoryActor.State.Node2RoomCount[entry.RoomNodeID]--
	}
	return &rpcpb.CenterReleaseRoomRouteAnswer{Ok: true}, nil
}

/*
功能: HandleListActiveRooms 分页返回当前全服活跃房间目录（供 Insight 运维后台实时监控）
*/
func (roomDirectoryManager *RoomDirectoryManager) HandleListActiveRooms(
	roomDirectoryActor *actor.RoomDirectoryActor,
	listAsk *rpcpb.CenterListActiveRoomsAsk,
) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	roomDirectoryManager.ensureLoaded(roomDirectoryActor)
	filterRoomID := strings.TrimSpace(listAsk.GetRoomId())

	allItems := make([]*rpcpb.ActiveRoomRouteItem, 0, len(roomDirectoryActor.State.RoomID2RouteMap))
	for _, entry := range roomDirectoryActor.State.RoomID2RouteMap {
		if filterRoomID != "" && entry.RoomID != filterRoomID {
			continue
		}
		allItems = append(allItems, &rpcpb.ActiveRoomRouteItem{
			RoomId:     entry.RoomID,
			RoomUuid:   entry.RoomUUID,
			RoomNodeId: entry.RoomNodeID,
			GameType:   entry.GameType,
			CreatorId:  entry.CreatorID,
			CreatedAt:  entry.CreatedAt,
		})
	}
	sort.Slice(allItems, func(leftIdx, rightIdx int) bool {
		return allItems[leftIdx].GetCreatedAt() > allItems[rightIdx].GetCreatedAt()
	})

	total := int32(len(allItems))
	page := int(listAsk.GetPage())
	if page <= 0 {
		page = 1
	}
	pageSize := int(listAsk.GetPageSize())
	if pageSize <= 0 {
		pageSize = 20
	}
	startIdx := (page - 1) * pageSize
	if startIdx >= len(allItems) {
		return &rpcpb.CenterListActiveRoomsAnswer{Total: total}, nil
	}
	endIdx := startIdx + pageSize
	if endIdx > len(allItems) {
		endIdx = len(allItems)
	}
	return &rpcpb.CenterListActiveRoomsAnswer{
		Total: total,
		Items: allItems[startIdx:endIdx],
	}, nil
}

/*
功能: HandleShutdown 优雅停服关闭 RoomDirectoryActor
*/
func (roomDirectoryManager *RoomDirectoryManager) HandleShutdown(
	roomDirectoryActor *actor.RoomDirectoryActor,
) (*rpcpb.CenterActorShutdownAnswer, error) {
	roomDirectoryActor.Close()
	return &rpcpb.CenterActorShutdownAnswer{Ok: true}, nil
}

/*
功能: generateNumericRoomID 生成指定长度的纯数字房间号（首字符非 0，兼容原版 6 位展示）
*/
func generateNumericRoomID(length int) string {
	digits := make([]byte, length)
	digits[0] = byte('1' + rand.IntN(9))
	for idx := 1; idx < length; idx++ {
		digits[idx] = byte('0' + rand.IntN(10))
	}
	return string(digits)
}
