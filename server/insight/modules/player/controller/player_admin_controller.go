package controller

import (
	"net/http"

	"simplegoactor/server/insight/modules/auth"
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/player"
)

/*
Insight 麻将玩家管理与房卡发放 HTTP 控制器
*/
type PlayerAdminController struct {
	authService        *auth.AuthService          `inject:""` //校验后台 JWT 与角色权限
	playerAdminService *player.PlayerAdminService `inject:""` //处理玩家检索与房卡金币充扣
}

/*
功能: RegisterRoutes 注册 /api/admin/players 与 /api/admin/players/currency 路由
*/
func (playerAdminController *PlayerAdminController) RegisterRoutes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("GET /api/admin/players", httputil.HandleAuthGet(playerAdminController.authService, playerAdminController.playerAdminService.HandleSearchPlayers))
	serveMux.HandleFunc("POST /api/admin/players/currency", httputil.HandleWriteJSON(playerAdminController.authService, playerAdminController.playerAdminService.HandleModifyCurrency))
}
