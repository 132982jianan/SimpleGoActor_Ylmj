import { defineStore } from 'pinia';
import { simplegoactor } from '../proto/clientProto';
import { gameSocket } from '../net/gameSocket';
import { fetchPortalBulletins, portalLogin, type BulletinEntry } from '../net/portalApi';
import { getErrorText } from '../net/errorText';
import { audioManager } from '../net/audioManager';
import { useRoomStore } from './roomStore';

const C = simplegoactor.client;
const MsgId = C.MsgId;

export type AppView = 'login' | 'createRole' | 'lobby' | 'table';

export interface PlayerBriefState {
  playerId: number;
  loginType: number;
  loginName: string;
  nickname: string;
  sex: number;
  headImgUrl: string;
  level: number;
  exp: number;
  coins: number;
  gems: number;
  clientIp: string;
}

const STORAGE_LAST_ACCOUNT = 'ylmj_last_account';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    view: 'login' as AppView,
    loading: false,
    lastAccount: localStorage.getItem(STORAGE_LAST_ACCOUNT) || '',
    loginType: 1 as 1 | 2,
    loginName: '',
    token: '',
    gameWsUrl: '',
    gameNodeId: 0,
    brief: null as PlayerBriefState | null,
    activeRoomId: '',
    bulletins: [] as BulletinEntry[],
    serverTimeOffsetMs: 0,
    toastText: '',
    toastTimer: 0 as number,
    kickedMessage: '',
    disconnectedReason: '',
    socketListenersBound: false,
  }),

  getters: {
    marqueeText(state): string {
      const scrolling = state.bulletins.filter((b) => b.type === 2);
      if (scrolling.length > 0) {
        return scrolling.map((b) => b.content).join('　　|　　');
      }
      return '欢迎来到幼麟四川麻将 · 血战到底 / 血流成河 · 亲友约局愉快，文明游戏！';
    },
    loginBulletins(state): BulletinEntry[] {
      return state.bulletins.filter((b) => b.type === 1);
    },
  },

  actions: {
    showToast(text: string, durationMs = 2600): void {
      if (!text) return;
      this.toastText = text;
      if (this.toastTimer) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastText = '';
        this.toastTimer = 0;
      }, durationMs);
    },

    async loadBulletins(): Promise<void> {
      this.bulletins = await fetchPortalBulletins();
    },

    bindSocketListeners(): void {
      if (this.socketListenersBound) return;
      this.socketListenersBound = true;

      gameSocket.onServerTime((serverTimeMs) => {
        this.serverTimeOffsetMs = serverTimeMs - Date.now();
      });

      gameSocket.onDisconnect((reason) => {
        if (this.view !== 'login' && !this.kickedMessage) {
          this.disconnectedReason = reason;
          this.showToast(`网络连接断开：${reason}`);
        }
      });

      gameSocket.onPush((msgId, body) => {
        if (msgId === MsgId.PLAYER_INFO_PUSH) {
          const push = C.PlayerInfoPush.decode(body);
          if (push.brief) {
            this.applyBrief(push.brief);
          }
          if (push.serverTimeMs) {
            this.serverTimeOffsetMs = Number(push.serverTimeMs) - Date.now();
          }
          return;
        }
        if (msgId === MsgId.PLAYER_CURRENCY_PUSH) {
          const push = C.PlayerCurrencyPush.decode(body);
          if (this.brief) {
            this.brief.coins = Number(push.coins || 0);
            this.brief.gems = Number(push.gems || 0);
          }
          const delta = Number(push.gemsDelta || 0);
          if (delta !== 0) {
            const sign = delta > 0 ? '+' : '';
            this.showToast(`${push.reason || '房卡变动'}（房卡 ${sign}${delta}）`);
          }
          return;
        }
        if (msgId === MsgId.CLOCK_SYNC_PUSH) {
          const push = C.ClockSyncPush.decode(body);
          if (push.serverTimeMs) {
            this.serverTimeOffsetMs = Number(push.serverTimeMs) - Date.now();
          }
          return;
        }
        if (msgId === MsgId.ACCOUNT_KICKED_PUSH) {
          const push = C.AccountKickedPush.decode(body);
          this.kickedMessage = push.message || '账号已被断开连接，请重新登录';
          gameSocket.disconnect('kicked');
          this.view = 'login';
          const roomStore = useRoomStore();
          roomStore.resetRoomState();
          return;
        }

        // 所有牌桌/聊天推送转发至 roomStore
        const roomStore = useRoomStore();
        roomStore.handlePush(msgId, body);
      });
    },

    applyBrief(raw: simplegoactor.client.IPlayerBrief): void {
      this.brief = {
        playerId: Number(raw.playerId || 0),
        loginType: Number(raw.loginType || 1),
        loginName: raw.loginName || this.loginName,
        nickname: raw.nickname || '',
        sex: Number(raw.sex || 1),
        headImgUrl: raw.headImgUrl || '',
        level: Number(raw.level || 1),
        exp: Number(raw.exp || 0),
        coins: Number(raw.coins || 0),
        gems: Number(raw.gems || 0),
        clientIp: raw.clientIp || '',
      };
    },

    async loginWithDebug(rawAccount: string): Promise<void> {
      const account = rawAccount.trim();
      if (!account) {
        throw new Error('请输入登录账号');
      }
      await this.executeLogin(1, { loginType: 1, loginName: account });
      localStorage.setItem(STORAGE_LAST_ACCOUNT, account);
      this.lastAccount = account;
    },

    async loginWithWx(wxCode: string): Promise<void> {
      const code = wxCode.trim();
      if (!code) {
        throw new Error('请输入微信授权码（或通过微信 OAuth 回调获取）');
      }
      await this.executeLogin(2, { loginType: 2, wxCode: code });
    },

    async executeLogin(
      loginType: 1 | 2,
      payload: { loginType: 1 | 2; loginName?: string; wxCode?: string },
    ): Promise<void> {
      this.loading = true;
      this.kickedMessage = '';
      this.disconnectedReason = '';
      try {
        this.bindSocketListeners();
        // 1. 请求 Portal 获取签名票据与负载均衡 Game WS 地址
        const portalRes = await portalLogin(payload);
        this.loginType = loginType;
        this.loginName = portalRes.loginName;
        this.token = portalRes.token;
        this.gameWsUrl = portalRes.gameWsUrl;
        this.gameNodeId = portalRes.gameNodeId;

        // 2. 与目标 Game 节点完成加密 WebSocket RSA+AES 握手
        await gameSocket.connectUrl(portalRes.gameWsUrl);

        // 3. 发送 PlayerLoginReq 登录认证
        const reqBytes = C.PlayerLoginReq.encode(
          C.PlayerLoginReq.create({
            loginType: loginType === 2 ? C.LoginType.LOGIN_TYPE_WX : C.LoginType.LOGIN_TYPE_DEBUG,
            loginName: portalRes.loginName,
            token: portalRes.token,
          }),
        ).finish();
        const respBytes = await gameSocket.request(MsgId.PLAYER_LOGIN_REQ, MsgId.PLAYER_LOGIN_RESP, reqBytes);
        const resp = C.PlayerLoginResp.decode(respBytes);
        if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
          throw new Error(getErrorText(resp.code));
        }
        if (resp.serverTimeMs) {
          this.serverTimeOffsetMs = Number(resp.serverTimeMs) - Date.now();
        }
        if (resp.needCreateRole) {
          this.brief = null;
          this.activeRoomId = '';
          this.view = 'createRole';
          return;
        }
        if (resp.brief) {
          this.applyBrief(resp.brief);
        }
        this.activeRoomId = resp.activeRoomId || '';
        await this.loadBulletins();

        // 若存在未结束房间，自动断线重连进入牌桌
        if (this.activeRoomId) {
          const roomStore = useRoomStore();
          try {
            await roomStore.reconnectRoom(this.activeRoomId);
            return;
          } catch (err) {
            this.showToast((err as Error).message || '房间已结束，已返回大厅');
            this.activeRoomId = '';
          }
        }
        this.view = 'lobby';
        audioManager.playBgm('bgMain');
      } finally {
        this.loading = false;
      }
    },

    async createRole(nickname: string, sex: number): Promise<void> {
      const cleanName = nickname.trim();
      if (!cleanName) {
        throw new Error('请输入角色昵称');
      }
      this.loading = true;
      try {
        const reqBytes = C.CreateRoleReq.encode(
          C.CreateRoleReq.create({ nickname: cleanName, sex }),
        ).finish();
        const respBytes = await gameSocket.request(MsgId.CREATE_ROLE_REQ, MsgId.CREATE_ROLE_RESP, reqBytes);
        const resp = C.CreateRoleResp.decode(respBytes);
        if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
          throw new Error(getErrorText(resp.code));
        }
        if (resp.brief) {
          this.applyBrief(resp.brief);
        }
        this.activeRoomId = '';
        await this.loadBulletins();
        this.view = 'lobby';
        audioManager.playBgm('bgMain');
        this.showToast(`欢迎 ${this.brief?.nickname || cleanName}！初始获赠 ${this.brief?.gems ?? 21} 张房卡`);
      } finally {
        this.loading = false;
      }
    },

    async refreshPlayerStatus(): Promise<void> {
      if (!gameSocket.isConnected()) return;
      const reqBytes = C.GetPlayerStatusReq.encode(C.GetPlayerStatusReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.GET_PLAYER_STATUS_REQ, MsgId.GET_PLAYER_STATUS_RESP, reqBytes);
      const resp = C.GetPlayerStatusResp.decode(respBytes);
      if (resp.code === C.ErrorCode.ERROR_CODE_OK && this.brief) {
        this.brief.coins = Number(resp.coins || 0);
        this.brief.gems = Number(resp.gems || 0);
        this.activeRoomId = resp.activeRoomId || '';
      }
    },

    async reconnectAfterDrop(): Promise<void> {
      if (this.loginType === 1 && this.loginName) {
        await this.loginWithDebug(this.loginName);
        this.showToast('重连成功');
      } else {
        this.logout();
      }
    },

    logout(): void {
      gameSocket.disconnect('logout');
      audioManager.stopBgm();
      const roomStore = useRoomStore();
      roomStore.resetRoomState();
      this.brief = null;
      this.activeRoomId = '';
      this.token = '';
      this.disconnectedReason = '';
      this.view = 'login';
    },
  },
});
