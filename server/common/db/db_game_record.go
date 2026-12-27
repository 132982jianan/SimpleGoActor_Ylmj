package db

import "simplegoactor/server/common/db/mahjong"

/*
单小局麻将战绩与完整录像回放文档（位于 simplegoactor_mj.db_game_record，合并原版 t_games 与 t_games_archive）
*/
type DbGameRecord struct {
	RecordID      string                     `bson:"_id"` //"{roomUUID}_{gameIndex}"
	RoomUUID      string                     //所属房间全局唯一 UUID
	RoomID        string                     //6 位房间号
	GameIndex     int32                      //第几小局（1 起）
	GameType      int32                      //玩法类型（1=血战，2=血流）
	PlayerIDs     []int64                    //参与本局的 4 位玩家 ID（用于按玩家检索战绩）
	BaseInfo      mahjong.GameReplayBaseInfo //回放初始起手牌与定缺快照
	ActionRecords []int32                    //紧凑三元组动作流 [seatIndex, ReplayActionType, tile, ...]
	Result        []mahjong.SeatRoundResult  //本小局 4 家番型、输赢分与总分结算详情
	Archived      bool                       //大局完结归档标记（true 表示可从玩家战绩查询回放）
	CreateTime    int64                      //本局创建时间戳（秒）
}
