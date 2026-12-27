package mahjong

/*
私人麻将房间玩法规则配置子文档
*/
type RoomConf struct {
	GameType        int32 //玩法类型（1=血战到底，2=血流成河）
	BaseScoreIndex  int32 //底分档位索引（0->1分, 1->2分, 2->5分）
	BaseScore       int32 //实际底分值
	ZimoRule        int32 //自摸规则（0=自摸加底, 1=自摸加番, 2=不加）
	DianGangHuaRule int32 //点杠花规则（0=放炮, 1=自摸）
	HuanSanZhang    bool  //是否开启换三张
	JiangDui        bool  //是否开启将对与龙七对/将七对
	MenQing         bool  //是否开启门清与中张
	TianDiHu        bool  //是否开启天地胡
	MaxFanIndex     int32 //封顶番数档位索引（0->3番, 1->4番, 2->5番）
	MaxFan          int32 //实际封顶番数
	MaxGamesIndex   int32 //局数档位索引（0->4局, 1->8局）
	MaxGames        int32 //实际总局数
	CreatorID       int64 //房主玩家 ID
}
