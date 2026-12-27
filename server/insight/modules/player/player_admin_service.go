package player

import (
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/player/manager"
	"simplegoactor/server/insight/modules/player/model"
)

/*
Insight 麻将玩家管理与房卡发放领域对外唯一服务入口
*/
type PlayerAdminService struct {
	playerAdminManager *manager.PlayerAdminManager `inject:""` //执行玩家检索与房卡/金币实时充扣
}

/*
功能: HandleSearchPlayers 按关键词检索玩家列表
*/
func (playerAdminService *PlayerAdminService) HandleSearchPlayers(adminContext *httputil.AdminContext) (any, error) {
	keyword := adminContext.Request.URL.Query().Get("keyword")
	if keyword == "" {
		keyword = adminContext.Request.URL.Query().Get("playerId")
	}
	if keyword == "" {
		keyword = adminContext.Request.URL.Query().Get("account")
	}
	return playerAdminService.playerAdminManager.HandleSearchPlayers(keyword)
}

/*
功能: HandleModifyCurrency 给玩家增减房卡或金币
*/
func (playerAdminService *PlayerAdminService) HandleModifyCurrency(
	adminContext *httputil.AdminContext,
	req *model.PlayerModifyCurrencyRequest,
) (any, error) {
	return playerAdminService.playerAdminManager.HandleModifyCurrency(adminContext.Principal, adminContext.RemoteIP, req)
}
