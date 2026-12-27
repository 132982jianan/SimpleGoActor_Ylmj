package model

/*
Insight 运维后台房卡与金币调整请求（替代原版 dealer_api add_user_gems）
*/
type PlayerModifyCurrencyRequest struct {
	PlayerID   int64  `json:"playerId"`   //目标玩家 ID
	GemsDelta  int64  `json:"gemsDelta"`  //房卡增减数量（正增负扣）
	CoinsDelta int64  `json:"coinsDelta"` //金币增减数量（正增负扣）
	Reason     string `json:"reason"`     //发放或调整备注原因
}
