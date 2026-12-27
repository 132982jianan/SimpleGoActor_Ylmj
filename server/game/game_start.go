package game

import (
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/account"
	accounthandler "simplegoactor/server/game/modules/account/handler"
	accountmgr "simplegoactor/server/game/modules/account/manager"
	"simplegoactor/server/game/modules/actorhandler"
	"simplegoactor/server/game/modules/lobby"
	lobbyhandler "simplegoactor/server/game/modules/lobby/handler"
	lobbymgr "simplegoactor/server/game/modules/lobby/manager"
	"simplegoactor/server/game/modules/network"
	"simplegoactor/server/game/modules/player"
	playermgr "simplegoactor/server/game/modules/player/manager"
	"simplegoactor/server/game/modules/roomproxy"
	roomproxyhandler "simplegoactor/server/game/modules/roomproxy/handler"
	roomproxymgr "simplegoactor/server/game/modules/roomproxy/manager"
	gamerpc "simplegoactor/server/game/modules/rpc"
	"simplegoactor/server/game/modules/session"
	sessionhandler "simplegoactor/server/game/modules/session/handler"
	sessionmgr "simplegoactor/server/game/modules/session/manager"
)

/*
功能: Init 统一注册幼麟四川麻将 Game 接入与大厅逻辑服全部单例与客户端协议路由到 DI 容器（零 init()）
*/
func Init(container *di.Container) {
	dispatcher := &network.ClientMsgDispatcher{}

	container.Provide(
		////////// 1. 网络网关与客户端协议分发器（2）//////////
		dispatcher,                 //客户端上行协议 MsgId -> Handler 路由分发器
		&network.WSServerService{}, //WebSocket 长连接监听网关（RSA 握手 + AES 加密帧编解码）

		////////// 2. 会话、账号与玩家领域（6）//////////
		&sessionmgr.SessionManager{}, //管理在线连接状态、心跳、加密收发包与强制踢下线
		&session.SessionService{},    //客户端会话 SessionActor 对外唯一服务入口
		&playermgr.PlayerManager{},   //在 PlayerActor 内处理档案加载、定时刷盘、退房清理与后台充卡
		&player.PlayerService{},      //玩家 PlayerActor 对外唯一服务入口
		&accountmgr.AccountManager{}, //在 AccountActor 内处理 LoginType+LoginName 票据鉴权、创角与跨 Game 顶号
		&account.AccountService{},    //账号 AccountActor 对外唯一服务入口

		////////// 3. 大厅与独立房间代理领域（4）//////////
		&lobbymgr.LobbyManager{},         //处理余额刷新、创房预扣房卡、进房寻址、断线重连与战绩回放查询
		&lobby.LobbyService{},            //大厅与战绩回放对外唯一服务入口
		&roomproxymgr.RoomProxyManager{}, //解析玩家所在 Room 节点并代理转发全部牌桌操作与聊天指令
		&roomproxy.RoomProxyService{},    //独立房间代理对外唯一服务入口

		////////// 4. 本节点全部 ActorHandler 注册器（3）//////////
		&actorhandler.SessionActorHandler{}, //向 ActorManager 绑定 SessionActor 邮箱消息处理器
		&actorhandler.AccountActorHandler{}, //向 ActorManager 绑定 AccountActor 邮箱消息处理器
		&actorhandler.PlayerActorHandler{},  //向 ActorManager 绑定 PlayerActor 邮箱消息处理器

		////////// 5. 对外 gRPC 服务（1）//////////
		&gamerpc.GameRpcImpl{}, //Game 接入服对外 gRPC 接口实现（顶号、Room 推包、退房回调、后台充卡）
	)

	// 集中全量绑定全部 28 个奇数客户端请求协议（启动期 PostInject 强制校验零遗漏）
	network.BindHandlers(container, dispatcher, map[clientpb.MsgId]any{
		// 1. 心跳、登录与创角（Session 级）
		clientpb.MsgId_HEART_REQ:        &sessionhandler.MsgHeartHandler{},
		clientpb.MsgId_PLAYER_LOGIN_REQ: &accounthandler.MsgPlayerLoginHandler{},
		clientpb.MsgId_CREATE_ROLE_REQ:  &accounthandler.MsgCreateRoleHandler{},

		// 2. 大厅、创房进房、重连与战绩回放（Player 级）
		clientpb.MsgId_GET_PLAYER_STATUS_REQ: &lobbyhandler.MsgGetPlayerStatusHandler{},
		clientpb.MsgId_CREATE_ROOM_REQ:       &lobbyhandler.MsgCreateRoomHandler{},
		clientpb.MsgId_ENTER_ROOM_REQ:        &lobbyhandler.MsgEnterRoomHandler{},
		clientpb.MsgId_RECONNECT_ROOM_REQ:    &lobbyhandler.MsgReconnectRoomHandler{},
		clientpb.MsgId_GET_HISTORY_LIST_REQ:  &lobbyhandler.MsgGetHistoryListHandler{},
		clientpb.MsgId_GET_ROOM_GAMES_REQ:    &lobbyhandler.MsgGetRoomGamesHandler{},
		clientpb.MsgId_GET_GAME_REPLAY_REQ:   &lobbyhandler.MsgGetGameReplayHandler{},

		// 3. 麻将牌桌操作、退房解散与 AI 调试机器人（Player -> Room 代理）
		clientpb.MsgId_ROOM_READY_REQ:          &roomproxyhandler.MsgRoomReadyHandler{},
		clientpb.MsgId_ROOM_HUAN_PAI_REQ:       &roomproxyhandler.MsgRoomHuanPaiHandler{},
		clientpb.MsgId_ROOM_DING_QUE_REQ:       &roomproxyhandler.MsgRoomDingQueHandler{},
		clientpb.MsgId_ROOM_CHU_PAI_REQ:        &roomproxyhandler.MsgRoomChuPaiHandler{},
		clientpb.MsgId_ROOM_PENG_REQ:           &roomproxyhandler.MsgRoomPengHandler{},
		clientpb.MsgId_ROOM_GANG_REQ:           &roomproxyhandler.MsgRoomGangHandler{},
		clientpb.MsgId_ROOM_HU_REQ:             &roomproxyhandler.MsgRoomHuHandler{},
		clientpb.MsgId_ROOM_GUO_REQ:            &roomproxyhandler.MsgRoomGuoHandler{},
		clientpb.MsgId_ROOM_LEAVE_REQ:          &roomproxyhandler.MsgRoomLeaveHandler{},
		clientpb.MsgId_ROOM_DISMISS_REQ:        &roomproxyhandler.MsgRoomDismissHandler{},
		clientpb.MsgId_ROOM_DISSOLVE_START_REQ: &roomproxyhandler.MsgRoomDissolveStartHandler{},
		clientpb.MsgId_ROOM_DISSOLVE_VOTE_REQ:  &roomproxyhandler.MsgRoomDissolveVoteHandler{},
		clientpb.MsgId_ROOM_ADD_BOT_REQ:        &roomproxyhandler.MsgRoomAddBotHandler{},
		clientpb.MsgId_ROOM_REMOVE_BOT_REQ:     &roomproxyhandler.MsgRoomRemoveBotHandler{},

		// 4. 房内聊天与语音（Player -> Room 代理）
		clientpb.MsgId_ROOM_CHAT_REQ:       &roomproxyhandler.MsgRoomChatHandler{},
		clientpb.MsgId_ROOM_QUICK_CHAT_REQ: &roomproxyhandler.MsgRoomQuickChatHandler{},
		clientpb.MsgId_ROOM_EMOJI_REQ:      &roomproxyhandler.MsgRoomEmojiHandler{},
		clientpb.MsgId_ROOM_VOICE_REQ:      &roomproxyhandler.MsgRoomVoiceHandler{},
	})
}
