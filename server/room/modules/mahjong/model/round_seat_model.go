package model

import (
	"simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
)

/*
单小局中单个座位的完整麻将手牌、操作权、番型与结算运行时状态
*/
type RoundSeatModel struct {
	SeatIndex        int32                         //座位索引（0 ~ 3）
	Holds            []int32                       //当前手牌列表
	CountMap         [define.MahjongTileTypeNum]int //27 种牌的手牌计数表（空间换时间）
	Folds            []int32                       //本座位弃牌河列表
	Pengs            []int32                       //已碰牌列表
	AnGangs          []int32                       //已暗杠牌列表
	DianGangs        []int32                       //已点杠牌列表
	WanGangs         []int32                       //已弯杠牌列表
	DingQueSuit      clientpb.TileSuit             //本局定缺花色
	Hued             bool                          //本局是否已胡过牌
	IsZimo           bool                          //本局是否自摸胡
	CanPeng          bool                          //当前是否可执行碰牌
	CanGang          bool                          //当前是否可执行杠牌
	GangTiles        []int32                       //当前可杠的候选牌列表
	CanHu            bool                          //当前是否可执行胡牌
	CanChuPai        bool                          //当前是否允许出牌
	LastFangGangSeat int32                         //最近点杠来源座位号（-1 表示无）
	LastGangAction   *RoundActionModel             //最近一次杠牌动作（用于呼叫转移）
	HasGangThisTurn  bool                          //本回合是否刚杠过牌（用于杠上花/杠上炮判定）
	HasActedFirst    bool                          //是否已经摸打/操作过（用于天胡/地胡判定）
	TingMap          map[int32]TingInfoModel       //当前听牌映射表（tile -> TingInfoModel）
	GuoHuFan         int32                         //本轮过胡拦截标记（-1 表示未过胡）
	HuanDone         bool                          //换三张阶段是否已提交 3 张选牌
	HuanTiles        []int32                       //本座位提交换出的 3 张牌
	Actions          []*RoundActionModel           //本局算分动作明细列表
	HuInfoList       []mahjong.HuDetailRecord      //胡牌明细列表（血流成河可多次追加）
	RoundScore       int32                         //本小局净输赢分
	Pattern          clientpb.HuPattern            //血战基础胡牌牌型
	Fan              int32                         //血战最终番数
	NumOfGen         int32                         //根数量
	IsQingYiSe       bool                          //是否清一色
	IsMenQing        bool                          //是否门清
	IsZhongZhang     bool                          //是否中张
	IsJinGouHu       bool                          //是否金钩胡
	IsHaiDiHu        bool                          //是否海底捞月
	IsTianHu         bool                          //是否天胡
	IsDiHu           bool                          //是否地胡
	IsGangHu         bool                          //是否杠上花/杠上炮
	IsQiangGangHu    bool                          //是否抢杠胡
}
