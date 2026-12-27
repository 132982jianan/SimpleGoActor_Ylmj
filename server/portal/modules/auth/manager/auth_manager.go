package manager

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"
	"time"

	"simplegoactor/server/common/access"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/configcenter"
	"simplegoactor/server/common/crypto"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/etcd"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/portal/modules/auth/model"
	"simplegoactor/server/portal/modules/gateway/httputil"
)

var validLoginNamePattern = regexp.MustCompile(`^[A-Za-z0-9_\-\.@]{1,64}$`)

/*
微信 OAuth2 令牌交换响应结构
*/
type wxAccessTokenResp struct {
	AccessToken string `json:"access_token"` //微信接口调用凭证
	OpenID      string `json:"openid"`       //微信用户唯一 OpenID
	ErrCode     int    `json:"errcode"`      //微信错误码
	ErrMsg      string `json:"errmsg"`       //微信错误说明
}

/*
微信 OAuth2 用户资料响应结构
*/
type wxUserInfoResp struct {
	OpenID     string `json:"openid"`     //微信用户唯一 OpenID
	Nickname   string `json:"nickname"`   //微信昵称
	Sex        int32  `json:"sex"`        //性别（1=男 2=女）
	HeadImgURL string `json:"headimgurl"` //头像 URL
	ErrCode    int    `json:"errcode"`    //微信错误码
	ErrMsg     string `json:"errmsg"`     //微信错误说明
}

/*
Portal 统一鉴权与 Game WS 路由分配管理器（仅支持 LoginDebug 账号输入登录与 LoginWx 微信登录）
*/
type AuthManager struct {
	cluster              *rpc.Cluster                       `inject:""` //获取健康 Game 节点列表与检查集群就绪状态
	runtimeConfigService *configcenter.RuntimeConfigService `inject:""` //读取热更新的 debug.yml（调试登录开关）与 deploy.yml（票据密钥与微信凭证）
}

/*
功能: HandleAuthLogin 执行 LoginType+LoginName 认证、封禁校验、账号建档、票据签发与低负载 Game 节点分配
*/
func (authManager *AuthManager) HandleAuthLogin(request *model.AuthLoginRequest, clientIP string) (*model.AuthLoginResponse, error) {
	// 1. 校验登录方式并解析最终 loginName（Debug 直接取输入账号，Wx 走微信授权换取唯一 OpenID）
	debugCfg := authManager.runtimeConfigService.Debug()
	deployCfg := authManager.runtimeConfigService.Deploy()
	loginType := clientpb.LoginType(request.LoginType)

	var loginName string
	var wxNickname string
	var wxHeadImgURL string
	var wxSex int32

	switch loginType {
	case clientpb.LoginType_LOGIN_TYPE_DEBUG:
		if !debugCfg.AllowDebugLogin {
			return nil, httputil.Forbidden("当前服务器已关闭账号输入调试登录，请使用微信登录")
		}
		loginName = strings.TrimSpace(request.LoginName)
		if !validLoginNamePattern.MatchString(loginName) || len(loginName) > 32 {
			return nil, httputil.BadRequest("请输入 1~32 位字母、数字或下划线组成的账号名")
		}

	case clientpb.LoginType_LOGIN_TYPE_WX:
		wxCode := strings.TrimSpace(request.WxCode)
		if wxCode == "" {
			return nil, httputil.BadRequest("微信授权 code 不能为空")
		}
		if strings.TrimSpace(deployCfg.WxAppID) == "" || strings.TrimSpace(deployCfg.WxAppSecret) == "" {
			return nil, httputil.BadRequest("服务端尚未配置微信开放平台 AppID/AppSecret，请在 Insight 配置中心 deploy.yml 填写或使用账号登录")
		}
		wxProfile, err := fetchWxProfileByCode(deployCfg.WxAppID, deployCfg.WxAppSecret, wxCode)
		if err != nil {
			return nil, httputil.BadRequest(fmt.Sprintf("微信授权校验失败：%v", err))
		}
		loginName = wxProfile.OpenID
		wxNickname = wxProfile.Nickname
		wxHeadImgURL = wxProfile.HeadImgURL
		wxSex = wxProfile.Sex

	default:
		return nil, httputil.BadRequest("不支持的登录方式，仅支持账号登录(1)或微信登录(2)")
	}

	// 2. 构造全局账号主键并校验封禁状态
	accountKey := crypto.FormatAccountKey(int32(loginType), loginName)
	nowMs := clock.NowMillis()
	if blockDoc, err := access.CheckLoginBlocked(accountKey, 0, clientIP, nowMs); err == nil && blockDoc != nil {
		reasonText := strings.TrimSpace(blockDoc.Reason)
		if reasonText == "" {
			reasonText = "违反游戏规范"
		}
		return nil, httputil.Forbidden(fmt.Sprintf("账号已被封禁，原因：%s", reasonText))
	}

	// 3. 初始化或更新 db_account 主档（微信登录同时刷新昵称/头像/性别）
	if mongo.Db.DbAccount != nil {
		existingAcc, err := mongo.Db.DbAccount.FindOne(accountKey)
		if err == nil && existingAcc == nil {
			_, _ = mongo.Db.DbAccount.Insert(&db.DbAccount{
				AccountKey:   accountKey,
				LoginType:    int32(loginType),
				LoginName:    loginName,
				WxNickname:   wxNickname,
				WxHeadImgURL: wxHeadImgURL,
				WxSex:        wxSex,
				LastLoginAt:  nowMs,
				LastLoginIP:  clientIP,
				CreatedAt:    nowMs,
				UpdatedAt:    nowMs,
			})
		} else if err == nil && existingAcc != nil {
			existingAcc.LastLoginAt = nowMs
			existingAcc.LastLoginIP = clientIP
			existingAcc.UpdatedAt = nowMs
			if loginType == clientpb.LoginType_LOGIN_TYPE_WX {
				existingAcc.WxNickname = wxNickname
				existingAcc.WxHeadImgURL = wxHeadImgURL
				existingAcc.WxSex = wxSex
			}
			_ = mongo.Db.DbAccount.Replace(accountKey, existingAcc)
		}
	}

	// 4. 同步 Center 全局逻辑时钟偏移
	serverTimeMs := nowMs
	if clockAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.GetClockOffset, &rpcpb.CenterGetClockOffsetAsk{}); err == nil && clockAns != nil {
		clock.SetOffsetMillis(clockAns.GetOffsetMs())
		serverTimeMs = clockAns.GetServerTimeMs()
	}

	// 5. 按在线会话负载挑选健康 Game 节点（优先选择当前连接数最少的 Game 节点）
	chosenGameNode, err := authManager.pickLeastLoadedGameNode()
	if err != nil {
		return nil, httputil.ServiceUnavailable("当前暂无可用游戏接入服，请稍后重试")
	}

	// 6. 签发短期 HMAC-SHA256 登录票据并返回给客户端直连加密 WS
	expireSec := int64(config.Global().LoginTokenExpireSec)
	if expireSec <= 0 {
		expireSec = 120
	}
	expireAtMs := serverTimeMs + expireSec*1000
	token, err := crypto.SignLoginToken(deployCfg.LoginTokenSecret, crypto.LoginTokenPayload{
		LoginType: int32(loginType),
		LoginName: loginName,
		ExpireAt:  expireAtMs,
	})
	if err != nil {
		return nil, httputil.InternalError("签发登录票据失败")
	}

	return &model.AuthLoginResponse{
		Ok:               true,
		LoginType:        int32(loginType),
		LoginName:        loginName,
		Token:            token,
		ExpireAtMs:       expireAtMs,
		GameNodeID:       chosenGameNode.NodeID,
		WsURL:            chosenGameNode.PublicWSURL(),
		ServerTimeMs:     serverTimeMs,
		MinClientVersion: deployCfg.MinClientVersion,
		ClusterReady:     authManager.cluster.HasHealthyNodes(etcd.NodeKindGame, etcd.NodeKindRoom, etcd.NodeKindCenter),
	}, nil
}

/*
功能: pickLeastLoadedGameNode 遍历全部健康在线 Game 节点并选取在线人数最少的节点
*/
func (authManager *AuthManager) pickLeastLoadedGameNode() (etcd.NodeInfo, error) {
	gameNodes := rpc.ListHealthyNodes(etcd.NodeKindGame)
	if len(gameNodes) == 0 {
		return etcd.NodeInfo{}, fmt.Errorf("no healthy game node")
	}
	if len(gameNodes) == 1 {
		return gameNodes[0], nil
	}

	bestNode := gameNodes[0]
	bestLoad := int32(1<<30 - 1)
	for _, gameNode := range gameNodes {
		statsAns, err := rpc.CallGame(gameNode.RoutingID(), rpcpb.GameRpcServiceClient.GetNodeStats, &rpcpb.GameGetNodeStatsAsk{})
		if err != nil || statsAns == nil {
			continue
		}
		if statsAns.GetOnlineSessions() < bestLoad {
			bestLoad = statsAns.GetOnlineSessions()
			bestNode = gameNode
		}
	}
	return bestNode, nil
}

/*
功能: fetchWxProfileByCode 调用微信开放平台 OAuth2 接口通过 code 换取唯一 OpenID 与基础资料
*/
func fetchWxProfileByCode(appID string, appSecret string, code string) (*wxUserInfoResp, error) {
	httpClient := &http.Client{Timeout: 6 * time.Second}

	tokenURL := fmt.Sprintf(
		"https://api.weixin.qq.com/sns/oauth2/access_token?appid=%s&secret=%s&code=%s&grant_type=authorization_code",
		url.QueryEscape(appID),
		url.QueryEscape(appSecret),
		url.QueryEscape(code),
	)
	tokenResp, err := httpClient.Get(tokenURL)
	if err != nil {
		return nil, err
	}
	defer tokenResp.Body.Close()

	var tokenData wxAccessTokenResp
	if err := json.NewDecoder(tokenResp.Body).Decode(&tokenData); err != nil {
		return nil, err
	}
	if tokenData.ErrCode != 0 || tokenData.OpenID == "" {
		return nil, fmt.Errorf("wx access_token errcode=%d errmsg=%s", tokenData.ErrCode, tokenData.ErrMsg)
	}

	userInfoURL := fmt.Sprintf(
		"https://api.weixin.qq.com/sns/userinfo?access_token=%s&openid=%s",
		url.QueryEscape(tokenData.AccessToken),
		url.QueryEscape(tokenData.OpenID),
	)
	userResp, err := httpClient.Get(userInfoURL)
	if err != nil {
		return &wxUserInfoResp{OpenID: tokenData.OpenID}, nil
	}
	defer userResp.Body.Close()

	var userData wxUserInfoResp
	if err := json.NewDecoder(userResp.Body).Decode(&userData); err != nil || userData.OpenID == "" {
		return &wxUserInfoResp{OpenID: tokenData.OpenID}, nil
	}
	return &userData, nil
}
