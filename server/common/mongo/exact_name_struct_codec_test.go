package mongo

import (
	"bytes"
	"reflect"
	"testing"

	"go.mongodb.org/mongo-driver/v2/bson"

	"simplegoactor/server/common/db"
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/db/player"
)

/*
功能: marshalWithExactRegistry 使用项目自定义 ExactNameStructCodec Registry 序列化文档为 BSON 字节流
*/
func marshalWithExactRegistry(t *testing.T, value any) []byte {
	t.Helper()
	var buf bytes.Buffer
	valueWriter := bson.NewDocumentWriter(&buf)
	encoder := bson.NewEncoder(valueWriter)
	encoder.SetRegistry(NewBSONRegistry())
	if err := encoder.Encode(value); err != nil {
		t.Fatalf("encode %T failed: %v", value, err)
	}
	return buf.Bytes()
}

/*
功能: unmarshalWithExactRegistry 使用项目自定义 ExactNameStructCodec Registry 反序列化 BSON 字节流
*/
func unmarshalWithExactRegistry(t *testing.T, raw []byte, target any) {
	t.Helper()
	valueReader := bson.NewDocumentReader(bytes.NewReader(raw))
	decoder := bson.NewDecoder(valueReader)
	decoder.SetRegistry(NewBSONRegistry())
	if err := decoder.Decode(target); err != nil {
		t.Fatalf("decode %T failed: %v", target, err)
	}
}

/*
功能: TestExactNameStructCodecRoundTrip 验证麻将数据库结构体及其子文档按 Go 原字段名（仅主键为 _id）编解码且可无损还原
*/
func TestExactNameStructCodecRoundTrip(t *testing.T) {
	// 1. 验证 DbAccount 的 BSON 键名与往返还原
	sourceAccount := db.DbAccount{
		AccountKey:  "1:alice",
		LoginType:   1,
		LoginName:   "alice",
		PlayerID:    100001,
		LastLoginAt: 1700000000000,
		LastLoginIP: "127.0.0.1",
		CreatedAt:   1699999000000,
		UpdatedAt:   1700000001000,
	}

	rawAccount := marshalWithExactRegistry(t, sourceAccount)

	var rawMap bson.M
	if err := bson.Unmarshal(rawAccount, &rawMap); err != nil {
		t.Fatalf("unmarshal raw bson.M failed: %v", err)
	}
	if rawMap["_id"] != "1:alice" {
		t.Fatalf("expected _id=1:alice, got %v", rawMap["_id"])
	}
	if rawMap["PlayerID"] != int64(100001) {
		t.Fatalf("expected PlayerID=100001, got %v", rawMap["PlayerID"])
	}
	if _, hasSnake := rawMap["player_id"]; hasSnake {
		t.Fatalf("unexpected snake_case key player_id in %+v", rawMap)
	}

	var decodedAccount db.DbAccount
	unmarshalWithExactRegistry(t, rawAccount, &decodedAccount)
	if !reflect.DeepEqual(sourceAccount, decodedAccount) {
		t.Fatalf("account round-trip mismatch:\ngot:  %+v\nwant: %+v", decodedAccount, sourceAccount)
	}

	// 2. 验证复杂嵌套结构体 DbPlayer 与 DbRoom 往返一致
	sourcePlayer := db.DbPlayer{
		PlayerID:      100001,
		AccountKey:    "1:alice",
		LoginType:     1,
		LoginName:     "alice",
		Nickname:      "雀神阿丽",
		Sex:           2,
		Level:         1,
		Coins:         1000,
		Gems:          21,
		CurrentRoomID: "123456",
		History: []player.RoomHistorySummary{
			{
				RoomUUID:   "1700000000123456",
				RoomID:     "123456",
				GameType:   1,
				CreateTime: 1700000000,
				Seats: []player.RoomHistorySeat{
					{PlayerID: 100001, Nickname: "雀神阿丽", Score: 12},
				},
			},
		},
	}
	rawPlayer := marshalWithExactRegistry(t, sourcePlayer)
	var decodedPlayer db.DbPlayer
	unmarshalWithExactRegistry(t, rawPlayer, &decodedPlayer)
	if !reflect.DeepEqual(sourcePlayer, decodedPlayer) {
		t.Fatalf("player round-trip mismatch:\ngot:  %+v\nwant: %+v", decodedPlayer, sourcePlayer)
	}

	sourceRoom := db.DbRoom{
		RoomUUID:   "1700000000123456",
		RoomID:     "123456",
		RoomNodeID: 1,
		Conf: mahjong.RoomConf{
			GameType:     1,
			BaseScore:    1,
			MaxFan:       4,
			MaxGames:     8,
			HuanSanZhang: true,
			CreatorID:    100001,
		},
		CostGems: 2,
		Seats: []mahjong.DbRoomSeat{
			{SeatIndex: 0, PlayerID: 100001, Nickname: "雀神阿丽", Score: 8},
		},
	}
	rawRoom := marshalWithExactRegistry(t, sourceRoom)
	var decodedRoom db.DbRoom
	unmarshalWithExactRegistry(t, rawRoom, &decodedRoom)
	if !reflect.DeepEqual(sourceRoom, decodedRoom) {
		t.Fatalf("room round-trip mismatch:\ngot:  %+v\nwant: %+v", decodedRoom, sourceRoom)
	}
}

/*
功能: TestQueryBuilderDSL 验证基于结构体字段指针偏移的强类型查询、更新、数组路径与排序构造器
*/
func TestQueryBuilderDSL(t *testing.T) {
	dbRoom := Schema[db.DbRoom]()
	dbRoomSeat := Schema[mahjong.DbRoomSeat]()
	dbGameRecord := Schema[db.DbGameRecord]()

	// 1. 验证 And + EqElem 过滤条件
	filter := And(
		Eq(dbRoom, &dbRoom.RoomID, "123456"),
		EqElem(dbRoom, &dbRoom.Seats, dbRoomSeat, &dbRoomSeat.PlayerID, int64(100001)),
	)
	wantFilter := bson.D{
		{Key: "RoomID", Value: "123456"},
		{Key: "Seats.PlayerID", Value: int64(100001)},
	}
	if !reflect.DeepEqual(filter.Doc, wantFilter) {
		t.Fatalf("filter mismatch: got %+v, want %+v", filter.Doc, wantFilter)
	}

	// 2. 验证 Set + AssignPos 更新语句
	update := Set(
		AssignPos(dbRoom, &dbRoom.Seats, dbRoomSeat, &dbRoomSeat.Score, int32(24)),
		Assign(dbRoom, &dbRoom.NumOfGames, int32(2)),
	)
	wantUpdate := bson.D{
		{Key: "$set", Value: bson.D{
			{Key: "Seats.$.Score", Value: int32(24)},
			{Key: "NumOfGames", Value: int32(2)},
		}},
	}
	if !reflect.DeepEqual(update.Doc, wantUpdate) {
		t.Fatalf("update mismatch: got %+v, want %+v", update.Doc, wantUpdate)
	}

	// 3. 验证嵌套子结构体字段指针（如 &dbRoom.Conf.MaxGames -> Conf.MaxGames）
	nestedFilter := Eq(dbRoom, &dbRoom.Conf.MaxGames, int32(8))
	wantNested := bson.D{{Key: "Conf.MaxGames", Value: int32(8)}}
	if !reflect.DeepEqual(nestedFilter.Doc, wantNested) {
		t.Fatalf("nested filter mismatch: got %+v, want %+v", nestedFilter.Doc, wantNested)
	}

	// 4. 验证同字段范围条件自动升级为 $and
	rangeFilter := And(
		Gte(dbGameRecord, &dbGameRecord.CreateTime, int64(100)),
		Lte(dbGameRecord, &dbGameRecord.CreateTime, int64(200)),
	)
	if len(rangeFilter.Doc) != 1 || rangeFilter.Doc[0].Key != "$and" {
		t.Fatalf("expected conflict range filter to wrap in $and, got %+v", rangeFilter.Doc)
	}

	// 5. 验证 SortBy 排序键
	sortSpec := SortBy(
		Asc(dbGameRecord, &dbGameRecord.RoomUUID),
		Desc(dbGameRecord, &dbGameRecord.GameIndex),
	)
	wantSort := bson.D{
		{Key: "RoomUUID", Value: int32(1)},
		{Key: "GameIndex", Value: int32(-1)},
	}
	if !reflect.DeepEqual(sortSpec.Doc, wantSort) {
		t.Fatalf("sort mismatch: got %+v, want %+v", sortSpec.Doc, wantSort)
	}
}
