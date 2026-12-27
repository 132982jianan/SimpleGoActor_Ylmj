package controller

import (
	"net/http"

	"simplegoactor/server/insight/modules/auth"
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/roomops"
)

/*
Insight 麻将房间监控、强解、战绩与时钟控制 HTTP 控制器
*/
type RoomOpsController struct {
	authService    *auth.AuthService       `inject:""` //校验后台 JWT 与角色权限
	roomOpsService *roomops.RoomOpsService `inject:""` //调度在线房间监控、强解、战绩与时钟接口
}

/*
功能: RegisterRoutes 注册 /api/admin/rooms/*、/api/admin/records 与 /api/admin/clock/* 路由
*/
func (roomOpsController *RoomOpsController) RegisterRoutes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("GET /api/admin/rooms", httputil.HandleAuthGet(roomOpsController.authService, roomOpsController.roomOpsService.HandleListActiveRooms))
	serveMux.HandleFunc("GET /api/admin/rooms/detail", httputil.HandleAuthGet(roomOpsController.authService, roomOpsController.roomOpsService.HandleGetRoomDetail))
	serveMux.HandleFunc("POST /api/admin/rooms/dissolve", httputil.HandleWriteJSON(roomOpsController.authService, roomOpsController.roomOpsService.HandleForceDissolveRoom))
	serveMux.HandleFunc("GET /api/admin/records", httputil.HandleAuthGet(roomOpsController.authService, roomOpsController.roomOpsService.HandleListGameRecords))
	serveMux.HandleFunc("GET /api/admin/clock", httputil.HandleAuthGet(roomOpsController.authService, roomOpsController.roomOpsService.HandleGetClock))
	serveMux.HandleFunc("POST /api/admin/clock/advance", httputil.HandleWriteJSON(roomOpsController.authService, roomOpsController.roomOpsService.HandleAdvanceClock))
}
