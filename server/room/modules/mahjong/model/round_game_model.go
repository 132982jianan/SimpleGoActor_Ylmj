package model

import (
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/proto/clientpb"
)

/*
正在进行中的单小局麻将牌桌状态
*/
type RoundGameModel struct {
	GameIndex        int32                      //当前为第几小局（1 起）
	Phase            clientpb.RoomPhase         //单局状态机阶段（换牌/定缺/行牌/结算）
	Mahjongs         []int32                    //108 张洗好后的牌墙数组
	CurrentIndex     int32                      //下一张待摸牌在牌墙中的游标
	ButtonSeat       int32                      //本局庄家座位号（0 ~ 3）
	TurnSeat         int32                      //当前轮次座位号（0 ~ 3）
	LastChuPai       int32                      //当前桌上刚打出待响应的牌 ID（-1 表示无）
	LastChuSeat      int32                      //最近一次出牌座位号（-1 表示无）
	HuanPaiMethod    clientpb.HuanPaiMethod     //本局换三张交换方向
	FirstHuSeat      int32                      //本局首位胡牌座位号（决定下局庄家，-1 表示无人胡）
	Yipaoduoxiang    int32                      //当前这一张牌已连续触发胡牌人数（判定一炮多响）
	LastHuSeat       int32                      //最近一次胡牌座位号
	DingQueDoneCount int32                      //已完成定缺人数（0 ~ 4）
	HuanPaiDoneCount int32                      //已完成换三张选牌人数（0 ~ 4）
	ActionRecords    []int32                    //紧凑三元组录像动作流 [seatIndex, ReplayActionType, tile, ...]
	BaseInfoSnapshot mahjong.GameReplayBaseInfo //行牌开始时固化的回放初始快照
	QiangGangCtx     *QiangGangCtxModel         //当前抢杠胡判定上下文（nil 表示无）
	Seats            [4]*RoundSeatModel         //4 座位单局运行时牌面状态
	CreateTime       int64                      //本局开局时间戳（秒）
}
