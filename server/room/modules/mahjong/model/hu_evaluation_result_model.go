package model

import "simplegoactor/server/common/proto/clientpb"

/*
胡牌番型与最终番数评估结果
*/
type HuEvaluationResult struct {
	Pattern      clientpb.HuPattern //最终识别牌型（含龙七对、将对、将七对）
	Fan          int32              //未封顶前的总番数
	CappedFan    int32              //按房间 maxFan 封顶后的有效番数
	NumOfGen     int32              //计入番数的根数量
	IsQingYiSe   bool               //是否清一色
	IsMenQing    bool               //是否门清
	IsZhongZhang bool               //是否中张
	IsJinGouHu   bool               //是否金钩胡
}
