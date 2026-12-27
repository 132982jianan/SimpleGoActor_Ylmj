package manager

import (
	"log/slog"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
Room -> Game 跨节点异步推包管理器（按座位玩家当前所在的 GameNodeID 分组批量 PostGame，零阻塞）
*/
type RoomPushManager struct {
}

/*
功能: SendToSeat 定向向房间内指定在线真人座位推送客户端 Protobuf 消息
*/
func (roomPushManager *RoomPushManager) SendToSeat(
	room *model.RoomModel,
	seatIndex int32,
	msgID clientpb.MsgId,
	protoMsg proto.Message,
) {
	if room == nil || seatIndex < 0 || seatIndex >= 4 || protoMsg == nil {
		return
	}
	seat := room.Seats[seatIndex]
	if seat == nil || seat.PlayerID <= 0 || seat.IsBot || !seat.Online || seat.GameNodeID <= 0 {
		return
	}
	bodyBytes, err := proto.Marshal(protoMsg)
	if err != nil {
		slog.Error("marshal room push proto failed", "roomId", room.RoomID, "msgId", msgID.String(), "error", err)
		return
	}
	rpc.PostGame(seat.GameNodeID, rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
		PlayerIds: []int64{seat.PlayerID},
		MsgId:     int32(msgID),
		Body:      bodyBytes,
	})
}

/*
功能: BroadcastToRoom 向房间内全部在线真人座位广播消息（excludeSeat >= 0 时排除指定座位，自动按 GameNodeID 分组合并 RPC）
*/
func (roomPushManager *RoomPushManager) BroadcastToRoom(
	room *model.RoomModel,
	msgID clientpb.MsgId,
	protoMsg proto.Message,
	excludeSeat int32,
) {
	if room == nil || protoMsg == nil {
		return
	}
	bodyBytes, err := proto.Marshal(protoMsg)
	if err != nil {
		slog.Error("marshal room broadcast proto failed", "roomId", room.RoomID, "msgId", msgID.String(), "error", err)
		return
	}

	node2Players := make(map[int32][]int64, 4)
	for i := int32(0); i < 4; i++ {
		if i == excludeSeat {
			continue
		}
		seat := room.Seats[i]
		if seat == nil || seat.PlayerID <= 0 || seat.IsBot || !seat.Online || seat.GameNodeID <= 0 {
			continue
		}
		node2Players[seat.GameNodeID] = append(node2Players[seat.GameNodeID], seat.PlayerID)
	}
	for gameNodeID, playerIDs := range node2Players {
		rpc.PostGame(gameNodeID, rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
			PlayerIds: playerIDs,
			MsgId:     int32(msgID),
			Body:      bodyBytes,
		})
	}
}
