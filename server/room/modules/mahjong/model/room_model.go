package model

import "simplegoactor/server/common/db/mahjong"

/*
单个活跃麻将房间的完整内存模型（由 RoomActor 独占维护）
*/
type RoomModel struct {
	RoomID          string             //6 位数字房间号
	RoomUUID        string             //房间全局唯一 UUID
	RoomNodeID      int32              //当前承载该房间的 Room 节点槽位 ID
	Conf            mahjong.RoomConf   //玩法规则配置（血战/血流及各项开关）
	CostGems        int64              //房主预扣房卡数（未开局解散退还用）
	CostPaid        bool               //首局开局核销房卡标记
	NumOfGames      int32              //已开局数
	NextButton      int32              //下一局庄家座位号（0 ~ 3）
	CreateTime      int64              //房间创建时间戳（秒）
	Seats           [4]*RoomSeatModel  //固定 4 座位跨局持久化状态
	Game            *RoundGameModel    //当前进行中的小局牌桌状态（nil 表示等待准备中）
	Dissolve        *DissolveVoteModel //中途投票解散状态（nil 表示无进行中投票）
	LastBotActionMs int64              //AI 调试机器人上一次决策时间戳（毫秒，用于节流拟真延迟）
	Destroyed       bool               //房间是否已彻底销毁
}
