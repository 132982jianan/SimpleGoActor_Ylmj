package model

import "simplegoactor/server/common/proto/clientpb"

/*
单张听牌候选项信息（牌型与基础番数）
*/
type TingInfoModel struct {
	Pattern clientpb.HuPattern //基础胡牌牌型（平胡/对对胡/七对）
	Fan     int32              //牌型基础番数（0/1/2）
}
