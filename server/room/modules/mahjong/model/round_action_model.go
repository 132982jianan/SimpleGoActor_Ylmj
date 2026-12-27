package model

import "simplegoactor/server/common/proto/clientpb"

/*
单小局中某座位的单条算分动作记录（刮风/下雨/转雨/自摸/接炮/查大叫等）
*/
type RoundActionModel struct {
	ActionType clientpb.RoundActionType //算分动作类型枚举
	Targets    []int32                  //关联支付目标座位索引列表
	Score      int32                    //单项基准分（杠分为倍率，胡分为算后分）
	IsZimo     bool                     //是否为自摸类胡牌
	StateNop   bool                     //true 表示该杠分因呼叫转移或流局退税作废不计
	OwnerSeat  int32                    //呼叫转移时记录原杠牌者座位号
	RefAction  *RoundActionModel        //呼叫转移引用的原杠牌动作指针
	PayTimes   int32                    //呼叫转移已被结算次数（一炮多响二次转移由杠者自赔）
}
