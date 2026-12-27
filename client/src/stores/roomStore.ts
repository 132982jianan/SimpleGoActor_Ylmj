import { defineStore } from 'pinia';
import { simplegoactor } from '../proto/clientProto';
import { gameSocket } from '../net/gameSocket';
import { getErrorText } from '../net/errorText';
import { audioManager } from '../net/audioManager';
import { lubanTables, tileIdToSuit } from '../config/lubanLoader';
import { useAuthStore } from './authStore';

const C = simplegoactor.client;
const MsgId = C.MsgId;

export interface SeatRuntime {
  seatIndex: number;
  playerId: number;
  nickname: string;
  sex: number;
  headImgUrl: string;
  clientIp: string;
  score: number;
  online: boolean;
  ready: boolean;
  isBot: boolean;
  dingQueSuit: number; // 0=未定缺 1=筒 2=条 3=万
  holds: number[];
  holdsCount: number;
  folds: number[];
  pengs: number[];
  anGangs: number[];
  dianGangs: number[];
  wanGangs: number[];
  hued: boolean;
  isZimo: boolean;
  huTiles: number[];
  huanPaiDone: boolean;
  huanTiles: number[];
}

export interface RoomConfState {
  gameType: number;
  baseScoreIndex: number;
  baseScore: number;
  zimoRule: number;
  dianGangHuaRule: number;
  huanSanZhang: boolean;
  jiangDui: boolean;
  menQing: boolean;
  tianDiHu: boolean;
  maxFanIndex: number;
  maxFan: number;
  maxGamesIndex: number;
  maxGames: number;
  creatorId: number;
}

export interface ActionPromptState {
  visible: boolean;
  targetTile: number;
  canPeng: boolean;
  canGang: boolean;
  gangTiles: number[];
  canHu: boolean;
}

export interface DissolveNoticeState {
  active: boolean;
  remainSec: number;
  initiatorSeat: number;
  states: boolean[];
}

export interface ChatBubbleItem {
  kind: 'text' | 'emoji' | 'voice';
  text: string;
  emojiId?: number;
  expiresAt: number;
}

export interface ChatLogItem {
  id: number;
  seatIndex: number;
  nickname: string;
  kind: 'text' | 'quick' | 'emoji' | 'voice';
  content: string;
  timeText: string;
}

export const EMOJI_LIST = [
  { id: 1, icon: '😄', label: '大笑' },
  { id: 2, icon: '😎', label: '得意' },
  { id: 3, icon: '😭', label: '哭泣' },
  { id: 4, icon: '😡', label: '生气' },
  { id: 5, icon: '🙏', label: '拜托' },
  { id: 6, icon: '👍', label: '点赞' },
  { id: 7, icon: '🔥', label: '手气旺' },
  { id: 8, icon: '💣', label: '炸弹' },
  { id: 9, icon: '🎉', label: '恭喜' },
  { id: 10, icon: '🤔', label: '思考' },
  { id: 11, icon: '😱', label: '震惊' },
  { id: 12, icon: '🍵', label: '喝茶' },
];

function createEmptySeat(seatIndex: number): SeatRuntime {
  return {
    seatIndex,
    playerId: 0,
    nickname: '',
    sex: 1,
    headImgUrl: '',
    clientIp: '',
    score: 0,
    online: false,
    ready: false,
    isBot: false,
    dingQueSuit: 0,
    holds: [],
    holdsCount: 0,
    folds: [],
    pengs: [],
    anGangs: [],
    dianGangs: [],
    wanGangs: [],
    hued: false,
    isZimo: false,
    huTiles: [],
    huanPaiDone: false,
    huanTiles: [],
  };
}

function sortHoldsByQue(holds: number[], queSuit: number): number[] {
  return [...holds].sort((a, b) => {
    const aQue = queSuit > 0 && tileIdToSuit(a) === queSuit ? 1 : 0;
    const bQue = queSuit > 0 && tileIdToSuit(b) === queSuit ? 1 : 0;
    if (aQue !== bQue) return aQue - bQue;
    return a - b;
  });
}

function removeFirst(arr: number[], value: number): void {
  const idx = arr.indexOf(value);
  if (idx >= 0) arr.splice(idx, 1);
}

export const useRoomStore = defineStore('room', {
  state: () => ({
    inRoom: false,
    roomId: '',
    roomUuid: '',
    conf: null as RoomConfState | null,
    numOfGames: 0,
    phase: C.RoomPhase.ROOM_PHASE_IDLE as number,
    buttonSeat: 0,
    turnSeat: -1,
    turnCountdown: 15,
    turnTimerId: 0 as number,
    remainMjCount: 0,
    lastChuSeat: -1,
    lastChuPai: -1,
    lastMoPaiTile: -1,
    pendingHanGangSeat: -1,
    huanPaiMethod: 0,
    huanPaiSuggested: [] as number[],
    huanPaiReceived: [] as number[],
    dingQueSuggested: 0,
    seats: [createEmptySeat(0), createEmptySeat(1), createEmptySeat(2), createEmptySeat(3)] as SeatRuntime[],
    actionPrompt: {
      visible: false,
      targetTile: -1,
      canPeng: false,
      canGang: false,
      gangTiles: [],
      canHu: false,
    } as ActionPromptState,
    dissolveNotice: {
      active: false,
      remainSec: 0,
      initiatorSeat: -1,
      states: [false, false, false, false],
    } as DissolveNoticeState,
    dissolveTimerId: 0 as number,
    roundOver: null as simplegoactor.client.IRoomRoundOverPush | null,
    showFinalResult: false,
    efxBanner: '' as string,
    efxTimerId: 0 as number,
    chatBubbles: {} as Record<number, ChatBubbleItem>,
    chatLogs: [] as ChatLogItem[],
    chatLogSeq: 1,

    // 战绩与录像回放状态
    historyList: [] as simplegoactor.client.IRoomHistorySummary[],
    roomGamesMap: {} as Record<string, simplegoactor.client.IRoomGameSummary[]>,
    isReplay: false,
    replayDetail: null as simplegoactor.client.IGameReplayDetail | null,
    replaySeatNames: ['座位1', '座位2', '座位3', '座位4'] as string[],
    replayCursor: 0,
    replayPlaying: false,
    replayTimerId: 0 as number,
    replaySpeedMs: 900,
  }),

  getters: {
    mySeatIndex(state): number {
      if (state.isReplay) return 0;
      const auth = useAuthStore();
      const myId = auth.brief?.playerId || 0;
      if (!myId) return 0;
      const idx = state.seats.findIndex((s) => s.playerId === myId);
      return idx >= 0 ? idx : 0;
    },
    mySeat(): SeatRuntime {
      return this.seats[this.mySeatIndex] || this.seats[0];
    },
    isCreator(state): boolean {
      const auth = useAuthStore();
      return !state.isReplay && !!state.conf && state.conf.creatorId === (auth.brief?.playerId || -1);
    },
    hasAnyBot(state): boolean {
      return state.seats.some((s) => s.isBot);
    },
    hasEmptySeat(state): boolean {
      return state.seats.some((s) => s.playerId === 0);
    },
    /**
     * 将绝对座位号 (0..3) 映射到屏幕相对方位：0=bottom(自己), 1=right(下家), 2=top(对家), 3=left(上家)
     */
    seatByRelative(): Record<'bottom' | 'right' | 'top' | 'left', SeatRuntime> {
      const base = this.mySeatIndex;
      return {
        bottom: this.seats[base % 4],
        right: this.seats[(base + 1) % 4],
        top: this.seats[(base + 2) % 4],
        left: this.seats[(base + 3) % 4],
      };
    },
    sameIpWarning(state): string {
      const ipMap = new Map<string, string[]>();
      for (const s of state.seats) {
        if (s.playerId > 0 && !s.isBot && s.clientIp) {
          const list = ipMap.get(s.clientIp) || [];
          list.push(s.nickname || `玩家${s.playerId}`);
          ipMap.set(s.clientIp, list);
        }
      }
      const dups: string[] = [];
      for (const [ip, names] of ipMap) {
        if (names.length >= 2) {
          dups.push(`${names.join('、')}（同 IP: ${ip}）`);
        }
      }
      return dups.join('；');
    },
    replayTotalSteps(state): number {
      const recs = state.replayDetail?.actionRecords || [];
      return Math.floor(recs.length / 3);
    },
  },

  actions: {
    resetRoomState(): void {
      this.stopTimers();
      this.inRoom = false;
      this.isReplay = false;
      this.replayDetail = null;
      this.roomId = '';
      this.roomUuid = '';
      this.conf = null;
      this.numOfGames = 0;
      this.phase = C.RoomPhase.ROOM_PHASE_IDLE;
      this.buttonSeat = 0;
      this.turnSeat = -1;
      this.remainMjCount = 0;
      this.lastChuSeat = -1;
      this.lastChuPai = -1;
      this.lastMoPaiTile = -1;
      this.pendingHanGangSeat = -1;
      this.huanPaiMethod = 0;
      this.huanPaiSuggested = [];
      this.huanPaiReceived = [];
      this.dingQueSuggested = 0;
      this.seats = [createEmptySeat(0), createEmptySeat(1), createEmptySeat(2), createEmptySeat(3)];
      this.clearActionPrompt();
      this.dissolveNotice = { active: false, remainSec: 0, initiatorSeat: -1, states: [false, false, false, false] };
      this.roundOver = null;
      this.showFinalResult = false;
      this.chatBubbles = {};
      this.chatLogs = [];
    },

    stopTimers(): void {
      if (this.turnTimerId) {
        window.clearInterval(this.turnTimerId);
        this.turnTimerId = 0;
      }
      if (this.dissolveTimerId) {
        window.clearInterval(this.dissolveTimerId);
        this.dissolveTimerId = 0;
      }
      if (this.replayTimerId) {
        window.clearInterval(this.replayTimerId);
        this.replayTimerId = 0;
      }
    },

    clearActionPrompt(): void {
      this.actionPrompt = {
        visible: false,
        targetTile: -1,
        canPeng: false,
        canGang: false,
        gangTiles: [],
        canHu: false,
      };
    },

    showEfxBanner(text: string): void {
      this.efxBanner = text;
      if (this.efxTimerId) window.clearTimeout(this.efxTimerId);
      this.efxTimerId = window.setTimeout(() => {
        this.efxBanner = '';
        this.efxTimerId = 0;
      }, 1500);
    },

    startTurnCountdown(sec: number): void {
      if (this.turnTimerId) window.clearInterval(this.turnTimerId);
      this.turnCountdown = Math.max(0, sec);
      this.turnTimerId = window.setInterval(() => {
        if (this.turnCountdown > 0) {
          this.turnCountdown--;
          if (this.turnCountdown === 3 && this.turnSeat === this.mySeatIndex) {
            audioManager.playSfx('timeup_alarm.mp3');
          }
        }
      }, 1000);
    },

    applySnapshot(snap: simplegoactor.client.IRoomSnapshot): void {
      this.inRoom = true;
      this.isReplay = false;
      this.roomId = snap.roomId || '';
      this.roomUuid = snap.roomUuid || '';
      this.numOfGames = Number(snap.numOfGames || 0);
      if (snap.conf) {
        this.conf = {
          gameType: Number(snap.conf.gameType || 1),
          baseScoreIndex: Number(snap.conf.baseScoreIndex || 0),
          baseScore: Number(snap.conf.baseScore || 1),
          zimoRule: Number(snap.conf.zimoRule || 0),
          dianGangHuaRule: Number(snap.conf.dianGangHuaRule || 0),
          huanSanZhang: !!snap.conf.huanSanZhang,
          jiangDui: !!snap.conf.jiangDui,
          menQing: !!snap.conf.menQing,
          tianDiHu: !!snap.conf.tianDiHu,
          maxFanIndex: Number(snap.conf.maxFanIndex || 0),
          maxFan: Number(snap.conf.maxFan || 3),
          maxGamesIndex: Number(snap.conf.maxGamesIndex || 0),
          maxGames: Number(snap.conf.maxGames || 4),
          creatorId: Number(snap.conf.creatorId || 0),
        };
      }
      const nextSeats = [createEmptySeat(0), createEmptySeat(1), createEmptySeat(2), createEmptySeat(3)];
      for (const s of snap.seats || []) {
        const idx = Number(s.seatIndex || 0);
        if (idx >= 0 && idx < 4) {
          nextSeats[idx] = {
            ...nextSeats[idx],
            seatIndex: idx,
            playerId: Number(s.playerId || 0),
            nickname: s.nickname || '',
            sex: Number(s.sex || 1),
            headImgUrl: s.headImgUrl || '',
            clientIp: s.clientIp || '',
            score: Number(s.score || 0),
            online: !!s.online,
            ready: !!s.ready,
            isBot: !!s.isBot,
          };
        }
      }
      this.seats = nextSeats;
      const auth = useAuthStore();
      auth.activeRoomId = this.roomId;
      auth.view = 'table';
      audioManager.playBgm('bgFight');
    },

    // ==================== 大厅建房 / 进房 / 重连 ====================

    async createRoom(confInput: Partial<RoomConfState>): Promise<void> {
      const reqBytes = C.CreateRoomReq.encode(
        C.CreateRoomReq.create({
          conf: C.RoomConf.create({
            gameType: confInput.gameType ?? C.GameType.GAME_TYPE_XZDD,
            baseScoreIndex: confInput.baseScoreIndex ?? 0,
            zimoRule: confInput.zimoRule ?? 0,
            dianGangHuaRule: confInput.dianGangHuaRule ?? 0,
            huanSanZhang: confInput.huanSanZhang ?? true,
            jiangDui: confInput.jiangDui ?? true,
            menQing: confInput.menQing ?? true,
            tianDiHu: confInput.tianDiHu ?? true,
            maxFanIndex: confInput.maxFanIndex ?? 1,
            maxGamesIndex: confInput.maxGamesIndex ?? 0,
          }),
        }),
      ).finish();
      const respBytes = await gameSocket.request(MsgId.CREATE_ROOM_REQ, MsgId.CREATE_ROOM_RESP, reqBytes);
      const resp = C.CreateRoomResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      const auth = useAuthStore();
      if (auth.brief) {
        auth.brief.gems = Number(resp.leftGems ?? auth.brief.gems);
      }
      this.resetRoomState();
      if (resp.room) {
        this.applySnapshot(resp.room);
      }
    },

    async enterRoom(roomId: string): Promise<void> {
      const cleanId = roomId.trim();
      if (cleanId.length !== 6) {
        throw new Error('请输入 6 位数字房间号');
      }
      const reqBytes = C.EnterRoomReq.encode(C.EnterRoomReq.create({ roomId: cleanId })).finish();
      const respBytes = await gameSocket.request(MsgId.ENTER_ROOM_REQ, MsgId.ENTER_ROOM_RESP, reqBytes);
      const resp = C.EnterRoomResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.resetRoomState();
      if (resp.room) {
        this.applySnapshot(resp.room);
      }
    },

    async reconnectRoom(roomId: string): Promise<void> {
      const reqBytes = C.ReconnectRoomReq.encode(C.ReconnectRoomReq.create({ roomId })).finish();
      const respBytes = await gameSocket.request(MsgId.RECONNECT_ROOM_REQ, MsgId.RECONNECT_ROOM_RESP, reqBytes);
      const resp = C.ReconnectRoomResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.resetRoomState();
      if (resp.room) {
        this.applySnapshot(resp.room);
      }
    },

    // ==================== 牌桌操作上行 ====================

    async sendReady(): Promise<void> {
      const reqBytes = C.RoomReadyReq.encode(C.RoomReadyReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_READY_REQ, MsgId.ROOM_READY_RESP, reqBytes);
      const resp = C.RoomReadyResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.roundOver = null;
    },

    async submitHuanPai(tiles: [number, number, number]): Promise<void> {
      const reqBytes = C.RoomHuanPaiReq.encode(
        C.RoomHuanPaiReq.create({ tile1: tiles[0], tile2: tiles[1], tile3: tiles[2] }),
      ).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_HUAN_PAI_REQ, MsgId.ROOM_HUAN_PAI_RESP, reqBytes);
      const resp = C.RoomHuanPaiResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      audioManager.playSfx('select.mp3');
    },

    async submitDingQue(suit: 1 | 2 | 3): Promise<void> {
      const reqBytes = C.RoomDingQueReq.encode(C.RoomDingQueReq.create({ suit })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_DING_QUE_REQ, MsgId.ROOM_DING_QUE_RESP, reqBytes);
      const resp = C.RoomDingQueResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.mySeat.dingQueSuit = suit;
      this.mySeat.holds = sortHoldsByQue(this.mySeat.holds, suit);
      audioManager.playSfx('select.mp3');
    },

    async chuPai(tile: number): Promise<void> {
      if (this.isReplay) return;
      const reqBytes = C.RoomChuPaiReq.encode(C.RoomChuPaiReq.create({ tile })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_CHU_PAI_REQ, MsgId.ROOM_CHU_PAI_RESP, reqBytes);
      const resp = C.RoomChuPaiResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.lastMoPaiTile = -1;
    },

    async sendPeng(): Promise<void> {
      const reqBytes = C.RoomPengReq.encode(C.RoomPengReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_PENG_REQ, MsgId.ROOM_PENG_RESP, reqBytes);
      const resp = C.RoomPengResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.clearActionPrompt();
    },

    async sendGang(tile: number): Promise<void> {
      const reqBytes = C.RoomGangReq.encode(C.RoomGangReq.create({ tile })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_GANG_REQ, MsgId.ROOM_GANG_RESP, reqBytes);
      const resp = C.RoomGangResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.clearActionPrompt();
    },

    async sendHu(): Promise<void> {
      const reqBytes = C.RoomHuReq.encode(C.RoomHuReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_HU_REQ, MsgId.ROOM_HU_RESP, reqBytes);
      const resp = C.RoomHuResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.clearActionPrompt();
    },

    async sendGuo(): Promise<void> {
      const reqBytes = C.RoomGuoReq.encode(C.RoomGuoReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_GUO_REQ, MsgId.ROOM_GUO_RESP, reqBytes);
      const resp = C.RoomGuoResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.clearActionPrompt();
    },

    async leaveRoom(): Promise<void> {
      const reqBytes = C.RoomLeaveReq.encode(C.RoomLeaveReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_LEAVE_REQ, MsgId.ROOM_LEAVE_RESP, reqBytes);
      const resp = C.RoomLeaveResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.returnToLobby();
    },

    async dismissRoom(): Promise<void> {
      const reqBytes = C.RoomDismissReq.encode(C.RoomDismissReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_DISMISS_REQ, MsgId.ROOM_DISMISS_RESP, reqBytes);
      const resp = C.RoomDismissResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.returnToLobby();
    },

    async startDissolve(): Promise<void> {
      const reqBytes = C.RoomDissolveStartReq.encode(C.RoomDissolveStartReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_DISSOLVE_START_REQ, MsgId.ROOM_DISSOLVE_START_RESP, reqBytes);
      const resp = C.RoomDissolveStartResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
    },

    async voteDissolve(agree: boolean): Promise<void> {
      const reqBytes = C.RoomDissolveVoteReq.encode(C.RoomDissolveVoteReq.create({ agree })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_DISSOLVE_VOTE_REQ, MsgId.ROOM_DISSOLVE_VOTE_RESP, reqBytes);
      const resp = C.RoomDissolveVoteResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
    },

    async addBot(fillAll: boolean): Promise<number> {
      const reqBytes = C.RoomAddBotReq.encode(C.RoomAddBotReq.create({ fillAll })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_ADD_BOT_REQ, MsgId.ROOM_ADD_BOT_RESP, reqBytes);
      const resp = C.RoomAddBotResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      return Number(resp.addedCount || 0);
    },

    async removeBot(removeAll: boolean, seatIndex = -1): Promise<number> {
      const reqBytes = C.RoomRemoveBotReq.encode(
        C.RoomRemoveBotReq.create({ removeAll, seatIndex }),
      ).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_REMOVE_BOT_REQ, MsgId.ROOM_REMOVE_BOT_RESP, reqBytes);
      const resp = C.RoomRemoveBotResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      return Number(resp.removedCount || 0);
    },

    async sendChat(content: string): Promise<void> {
      const reqBytes = C.RoomChatReq.encode(C.RoomChatReq.create({ content })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_CHAT_REQ, MsgId.ROOM_CHAT_RESP, reqBytes);
      const resp = C.RoomChatResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
    },

    async sendQuickChat(chatId: number): Promise<void> {
      const reqBytes = C.RoomQuickChatReq.encode(C.RoomQuickChatReq.create({ chatId })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_QUICK_CHAT_REQ, MsgId.ROOM_QUICK_CHAT_RESP, reqBytes);
      const resp = C.RoomQuickChatResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
    },

    async sendEmoji(emojiId: number): Promise<void> {
      const reqBytes = C.RoomEmojiReq.encode(C.RoomEmojiReq.create({ emojiId })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_EMOJI_REQ, MsgId.ROOM_EMOJI_RESP, reqBytes);
      const resp = C.RoomEmojiResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
    },

    async sendVoice(mimeType: string, audioData: Uint8Array, durationMs: number): Promise<void> {
      const reqBytes = C.RoomVoiceReq.encode(
        C.RoomVoiceReq.create({ mimeType, audioData, durationMs }),
      ).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_VOICE_REQ, MsgId.ROOM_VOICE_RESP, reqBytes);
      const resp = C.RoomVoiceResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
    },

    returnToLobby(): void {
      const auth = useAuthStore();
      this.resetRoomState();
      auth.activeRoomId = '';
      auth.view = 'lobby';
      audioManager.playBgm('bgMain');
      void auth.refreshPlayerStatus();
    },

    // ==================== 战绩与录像回放 ====================

    async loadHistoryList(): Promise<void> {
      const reqBytes = C.GetHistoryListReq.encode(C.GetHistoryListReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.GET_HISTORY_LIST_REQ, MsgId.GET_HISTORY_LIST_RESP, reqBytes);
      const resp = C.GetHistoryListResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.historyList = resp.history || [];
    },

    async loadRoomGames(roomUuid: string): Promise<simplegoactor.client.IRoomGameSummary[]> {
      const reqBytes = C.GetRoomGamesReq.encode(C.GetRoomGamesReq.create({ roomUuid })).finish();
      const respBytes = await gameSocket.request(MsgId.GET_ROOM_GAMES_REQ, MsgId.GET_ROOM_GAMES_RESP, reqBytes);
      const resp = C.GetRoomGamesResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.roomGamesMap[roomUuid] = resp.games || [];
      return this.roomGamesMap[roomUuid];
    },

    async startReplay(roomUuid: string, gameIndex: number, seatNames: string[], roomId: string): Promise<void> {
      const reqBytes = C.GetGameReplayReq.encode(
        C.GetGameReplayReq.create({ roomUuid, gameIndex }),
      ).finish();
      const respBytes = await gameSocket.request(MsgId.GET_GAME_REPLAY_REQ, MsgId.GET_GAME_REPLAY_RESP, reqBytes);
      const resp = C.GetGameReplayResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK || !resp.detail) {
        throw new Error(getErrorText(resp.code, '暂无回放录像'));
      }
      this.resetRoomState();
      this.isReplay = true;
      this.inRoom = true;
      this.roomId = roomId;
      this.roomUuid = roomUuid;
      this.numOfGames = gameIndex;
      this.replayDetail = resp.detail;
      this.replaySeatNames = seatNames.length === 4 ? [...seatNames] : ['座位1', '座位2', '座位3', '座位4'];
      this.applyReplayStep(0);
      const auth = useAuthStore();
      auth.view = 'table';
      this.toggleReplayPlay(true);
    },

    applyReplayStep(targetStep: number): void {
      if (!this.replayDetail?.baseInfo) return;
      const base = this.replayDetail.baseInfo;
      const total = this.replayTotalSteps;
      const clamped = Math.max(0, Math.min(total, targetStep));
      this.replayCursor = clamped;

      this.conf = {
        gameType: Number(base.gameType || 1),
        baseScoreIndex: 0,
        baseScore: 1,
        zimoRule: 0,
        dianGangHuaRule: 0,
        huanSanZhang: Number(base.huanPaiMethod || 0) > 0,
        jiangDui: false,
        menQing: false,
        tianDiHu: false,
        maxFanIndex: 0,
        maxFan: 4,
        maxGamesIndex: 0,
        maxGames: this.numOfGames,
        creatorId: 0,
      };
      this.phase = C.RoomPhase.ROOM_PHASE_PLAYING;
      this.buttonSeat = Number(base.buttonSeat || 0);
      this.turnSeat = this.buttonSeat;
      this.lastChuSeat = -1;
      this.lastChuPai = -1;
      this.remainMjCount = 55;

      const nextSeats = [createEmptySeat(0), createEmptySeat(1), createEmptySeat(2), createEmptySeat(3)];
      for (let i = 0; i < 4; i++) {
        const holds = [...(base.seatHolds?.[i]?.holds || [])];
        const que = Number(base.dingQueSuits?.[i] || 0);
        nextSeats[i].playerId = i + 1;
        nextSeats[i].nickname = this.replaySeatNames[i] || `座位${i + 1}`;
        nextSeats[i].online = true;
        nextSeats[i].ready = true;
        nextSeats[i].dingQueSuit = que;
        nextSeats[i].holds = sortHoldsByQue(holds, que);
        nextSeats[i].holdsCount = holds.length;
      }

      const recs = this.replayDetail.actionRecords || [];
      let pendingChuSeat = -1;
      let pendingChuTile = -1;

      for (let step = 0; step < clamped; step++) {
        const seatIdx = recs[step * 3];
        const act = recs[step * 3 + 1];
        const tile = recs[step * 3 + 2];
        const seat = nextSeats[seatIdx];
        if (!seat) continue;

        if (act === C.ReplayActionType.REPLAY_ACTION_CHU_PAI) {
          removeFirst(seat.holds, tile);
          seat.holdsCount = seat.holds.length;
          pendingChuSeat = seatIdx;
          pendingChuTile = tile;
          this.lastChuSeat = seatIdx;
          this.lastChuPai = tile;
          this.turnSeat = seatIdx;
        } else if (act === C.ReplayActionType.REPLAY_ACTION_MO_PAI) {
          if (pendingChuSeat >= 0 && pendingChuTile >= 0) {
            nextSeats[pendingChuSeat].folds.push(pendingChuTile);
            pendingChuSeat = -1;
            pendingChuTile = -1;
          }
          seat.holds.push(tile);
          seat.holds = sortHoldsByQue(seat.holds, seat.dingQueSuit);
          seat.holdsCount = seat.holds.length;
          this.remainMjCount = Math.max(0, this.remainMjCount - 1);
          this.turnSeat = seatIdx;
        } else if (act === C.ReplayActionType.REPLAY_ACTION_PENG) {
          removeFirst(seat.holds, tile);
          removeFirst(seat.holds, tile);
          seat.holdsCount = seat.holds.length;
          seat.pengs.push(tile);
          pendingChuSeat = -1;
          pendingChuTile = -1;
          this.turnSeat = seatIdx;
        } else if (act === C.ReplayActionType.REPLAY_ACTION_GANG) {
          const inHand = seat.holds.filter((t) => t === tile).length;
          if (inHand >= 4) {
            for (let k = 0; k < 4; k++) removeFirst(seat.holds, tile);
            seat.anGangs.push(tile);
          } else if (seat.pengs.includes(tile)) {
            removeFirst(seat.holds, tile);
            removeFirst(seat.pengs, tile);
            seat.wanGangs.push(tile);
          } else {
            for (let k = 0; k < 3; k++) removeFirst(seat.holds, tile);
            seat.dianGangs.push(tile);
            pendingChuSeat = -1;
            pendingChuTile = -1;
          }
          seat.holdsCount = seat.holds.length;
          this.turnSeat = seatIdx;
        } else if (act === C.ReplayActionType.REPLAY_ACTION_HU || act === C.ReplayActionType.REPLAY_ACTION_ZI_MO) {
          seat.hued = true;
          seat.isZimo = act === C.ReplayActionType.REPLAY_ACTION_ZI_MO;
          seat.huTiles.push(tile);
          if (act === C.ReplayActionType.REPLAY_ACTION_HU && pendingChuSeat < 0 && this.turnSeat >= 0 && this.turnSeat !== seatIdx) {
            // 抢杠胡：从原弯杠者手牌中移除被抢的那张牌
            removeFirst(nextSeats[this.turnSeat].holds, tile);
            nextSeats[this.turnSeat].holdsCount = nextSeats[this.turnSeat].holds.length;
          }
          pendingChuSeat = -1;
          pendingChuTile = -1;
        }
      }

      if (pendingChuSeat >= 0 && pendingChuTile >= 0 && clamped === total) {
        nextSeats[pendingChuSeat].folds.push(pendingChuTile);
      }
      this.seats = nextSeats;
    },

    toggleReplayPlay(forcePlay?: boolean): void {
      const next = forcePlay !== undefined ? forcePlay : !this.replayPlaying;
      this.replayPlaying = next;
      if (this.replayTimerId) {
        window.clearInterval(this.replayTimerId);
        this.replayTimerId = 0;
      }
      if (next) {
        this.replayTimerId = window.setInterval(() => {
          if (this.replayCursor >= this.replayTotalSteps) {
            this.toggleReplayPlay(false);
            return;
          }
          this.applyReplayStep(this.replayCursor + 1);
          audioManager.playSfx('give.mp3');
        }, this.replaySpeedMs);
      }
    },

    exitReplay(): void {
      this.returnToLobby();
    },

    // ==================== 服务端主动推送分发 ====================

    handlePush(msgId: number, body: Uint8Array): void {
      const auth = useAuthStore();

      switch (msgId) {
        case MsgId.ROOM_SEAT_JOINED_PUSH: {
          const push = C.RoomSeatJoinedPush.decode(body);
          if (push.seat) {
            const idx = Number(push.seat.seatIndex || 0);
            if (idx >= 0 && idx < 4) {
              this.seats[idx] = {
                ...this.seats[idx],
                seatIndex: idx,
                playerId: Number(push.seat.playerId || 0),
                nickname: push.seat.nickname || '',
                sex: Number(push.seat.sex || 1),
                headImgUrl: push.seat.headImgUrl || '',
                clientIp: push.seat.clientIp || '',
                score: Number(push.seat.score || 0),
                online: !!push.seat.online,
                ready: !!push.seat.ready,
                isBot: !!push.seat.isBot,
              };
            }
          }
          break;
        }
        case MsgId.ROOM_SEAT_LEFT_PUSH: {
          const push = C.RoomSeatLeftPush.decode(body);
          const idx = Number(push.seatIndex ?? -1);
          if (idx >= 0 && idx < 4) {
            this.seats[idx] = createEmptySeat(idx);
          }
          break;
        }
        case MsgId.ROOM_SEAT_STATE_PUSH: {
          const push = C.RoomSeatStatePush.decode(body);
          const seat = this.seats.find((s) => s.playerId === Number(push.playerId));
          if (seat) seat.online = !!push.online;
          break;
        }
        case MsgId.ROOM_SEAT_READY_PUSH: {
          const push = C.RoomSeatReadyPush.decode(body);
          const seat = this.seats.find((s) => s.playerId === Number(push.playerId));
          if (seat) seat.ready = !!push.ready;
          break;
        }
        case MsgId.ROOM_DISMISSED_PUSH: {
          const push = C.RoomDismissedPush.decode(body);
          auth.showToast(push.reason || '房间已解散');
          this.returnToLobby();
          break;
        }
        case MsgId.ROOM_GAME_NUM_PUSH: {
          const push = C.RoomGameNumPush.decode(body);
          this.numOfGames = Number(push.numOfGames || 0);
          break;
        }
        case MsgId.ROOM_GAME_BEGIN_PUSH: {
          const push = C.RoomGameBeginPush.decode(body);
          this.buttonSeat = Number(push.buttonSeat || 0);
          this.roundOver = null;
          this.clearActionPrompt();
          this.lastChuSeat = -1;
          this.lastChuPai = -1;
          this.lastMoPaiTile = -1;
          this.huanPaiMethod = 0;
          this.huanPaiSuggested = [];
          this.huanPaiReceived = [];
          this.dingQueSuggested = 0;
          for (let i = 0; i < 4; i++) {
            const s = this.seats[i];
            s.ready = false;
            s.dingQueSuit = 0;
            s.holds = [];
            s.holdsCount = i === this.buttonSeat ? 14 : 13;
            s.folds = [];
            s.pengs = [];
            s.anGangs = [];
            s.dianGangs = [];
            s.wanGangs = [];
            s.hued = false;
            s.isZimo = false;
            s.huTiles = [];
            s.huanPaiDone = false;
            s.huanTiles = [];
          }
          audioManager.playSfx('shuffle.mp3');
          break;
        }
        case MsgId.ROOM_HOLDS_PUSH: {
          const push = C.RoomHoldsPush.decode(body);
          const mySeat = this.mySeat;
          mySeat.holds = sortHoldsByQue([...(push.holds || [])], mySeat.dingQueSuit);
          mySeat.holdsCount = mySeat.holds.length;
          if (this.phase !== C.RoomPhase.ROOM_PHASE_PLAYING) {
            audioManager.playSfx('deal.mp3');
          }
          break;
        }
        case MsgId.ROOM_HUAN_PAI_START_PUSH: {
          const push = C.RoomHuanPaiStartPush.decode(body);
          this.phase = C.RoomPhase.ROOM_PHASE_HUAN_PAI;
          this.huanPaiSuggested = [...(push.suggestedTiles || [])];
          this.huanPaiReceived = [];
          for (const s of this.seats) {
            s.huanPaiDone = false;
            s.huanTiles = [];
          }
          break;
        }
        case MsgId.ROOM_HUAN_PAI_NOTIFY_PUSH: {
          const push = C.RoomHuanPaiNotifyPush.decode(body);
          const idx = Number(push.seatIndex ?? -1);
          if (idx >= 0 && idx < 4) {
            this.seats[idx].huanPaiDone = true;
            if (push.huanTiles && push.huanTiles.length > 0) {
              this.seats[idx].huanTiles = [...push.huanTiles];
            }
          }
          break;
        }
        case MsgId.ROOM_HUAN_PAI_OVER_PUSH: {
          const push = C.RoomHuanPaiOverPush.decode(body);
          this.huanPaiMethod = Number(push.method || 0);
          this.huanPaiReceived = [...(push.receivedTiles || [])];
          const dirText =
            this.huanPaiMethod === C.HuanPaiMethod.HUAN_PAI_OPPOSITE
              ? '对家换牌'
              : this.huanPaiMethod === C.HuanPaiMethod.HUAN_PAI_NEXT
                ? '顺时针换牌'
                : '逆时针换牌';
          this.showEfxBanner(`换三张完成（${dirText}）`);
          break;
        }
        case MsgId.ROOM_DING_QUE_START_PUSH: {
          const push = C.RoomDingQueStartPush.decode(body);
          this.phase = C.RoomPhase.ROOM_PHASE_DING_QUE;
          this.dingQueSuggested = Number(push.suggestedSuit || 1);
          break;
        }
        case MsgId.ROOM_DING_QUE_NOTIFY_PUSH: {
          const push = C.RoomDingQueNotifyPush.decode(body);
          const idx = Number(push.seatIndex ?? -1);
          if (idx >= 0 && idx < 4 && this.seats[idx].dingQueSuit === 0) {
            // 他家已完成定缺，公开前以 -1 标记等待揭晓
            this.seats[idx].dingQueSuit = -1;
          }
          break;
        }
        case MsgId.ROOM_DING_QUE_FINISH_PUSH: {
          const push = C.RoomDingQueFinishPush.decode(body);
          const suits = push.suits || [];
          for (let i = 0; i < 4; i++) {
            this.seats[i].dingQueSuit = Number(suits[i] || 0);
          }
          this.mySeat.holds = sortHoldsByQue(this.mySeat.holds, this.mySeat.dingQueSuit);
          audioManager.playSfx('sort.mp3');
          break;
        }
        case MsgId.ROOM_PLAYING_PUSH: {
          this.phase = C.RoomPhase.ROOM_PHASE_PLAYING;
          break;
        }
        case MsgId.ROOM_MJ_COUNT_PUSH: {
          const push = C.RoomMjCountPush.decode(body);
          this.remainMjCount = Number(push.remainCount || 0);
          break;
        }
        case MsgId.ROOM_TURN_PUSH: {
          const push = C.RoomTurnPush.decode(body);
          this.turnSeat = Number(push.turnSeat ?? -1);
          this.startTurnCountdown(Number(push.countdownSec || 15));
          break;
        }
        case MsgId.ROOM_MO_PAI_PUSH: {
          const push = C.RoomMoPaiPush.decode(body);
          const tile = Number(push.tile);
          const mySeat = this.mySeat;
          mySeat.holds.push(tile);
          mySeat.holdsCount = mySeat.holds.length;
          this.lastMoPaiTile = tile;
          audioManager.playSfx('deal.mp3');
          break;
        }
        case MsgId.ROOM_CHU_PAI_NOTIFY_PUSH: {
          const push = C.RoomChuPaiNotifyPush.decode(body);
          const seatIdx = Number(push.seatIndex ?? -1);
          const tile = Number(push.tile);
          this.pendingHanGangSeat = -1;
          this.lastChuSeat = seatIdx;
          this.lastChuPai = tile;
          if (seatIdx >= 0 && seatIdx < 4) {
            const seat = this.seats[seatIdx];
            if (seatIdx === this.mySeatIndex) {
              removeFirst(seat.holds, tile);
              seat.holds = sortHoldsByQue(seat.holds, seat.dingQueSuit);
              seat.holdsCount = seat.holds.length;
              this.lastMoPaiTile = -1;
            } else {
              seat.holdsCount = Math.max(0, seat.holdsCount - 1);
            }
          }
          audioManager.playSfx('give.mp3');
          audioManager.playTileVoice(tile);
          break;
        }
        case MsgId.ROOM_ACTION_PUSH: {
          const push = C.RoomActionPush.decode(body);
          if (push.canPeng || push.canGang || push.canHu) {
            this.actionPrompt = {
              visible: true,
              targetTile: Number(push.targetTile ?? -1),
              canPeng: !!push.canPeng,
              canGang: !!push.canGang,
              gangTiles: [...(push.gangTiles || [])],
              canHu: !!push.canHu,
            };
          } else {
            this.clearActionPrompt();
          }
          break;
        }
        case MsgId.ROOM_PENG_NOTIFY_PUSH: {
          const push = C.RoomPengNotifyPush.decode(body);
          const seatIdx = Number(push.seatIndex ?? -1);
          const tile = Number(push.tile);
          if (seatIdx >= 0 && seatIdx < 4) {
            const seat = this.seats[seatIdx];
            seat.pengs.push(tile);
            if (seatIdx === this.mySeatIndex) {
              removeFirst(seat.holds, tile);
              removeFirst(seat.holds, tile);
              seat.holds = sortHoldsByQue(seat.holds, seat.dingQueSuit);
              seat.holdsCount = seat.holds.length;
            } else {
              seat.holdsCount = Math.max(0, seat.holdsCount - 2);
            }
          }
          this.lastChuSeat = -1;
          this.lastChuPai = -1;
          this.clearActionPrompt();
          this.showEfxBanner(`${this.seats[seatIdx]?.nickname || ''} 碰!`);
          audioManager.playActionVoice('peng');
          break;
        }
        case MsgId.ROOM_HAN_GANG_NOTIFY_PUSH: {
          const push = C.RoomHanGangNotifyPush.decode(body);
          const hanSeat = Number(push.seatIndex ?? -1);
          this.pendingHanGangSeat = hanSeat;
          const seat = this.seats[hanSeat];
          this.showEfxBanner(`${seat?.nickname || ''} 杠!`);
          break;
        }
        case MsgId.ROOM_GANG_NOTIFY_PUSH: {
          const push = C.RoomGangNotifyPush.decode(body);
          this.pendingHanGangSeat = -1;
          const seatIdx = Number(push.seatIndex ?? -1);
          const tile = Number(push.tile);
          const gangType = Number(push.gangType);
          if (seatIdx >= 0 && seatIdx < 4) {
            const seat = this.seats[seatIdx];
            if (gangType === C.GangType.GANG_TYPE_AN_GANG) {
              seat.anGangs.push(tile);
              if (seatIdx === this.mySeatIndex) {
                for (let k = 0; k < 4; k++) removeFirst(seat.holds, tile);
              } else {
                seat.holdsCount = Math.max(0, seat.holdsCount - 4);
              }
              this.showEfxBanner(`${seat.nickname} 下雨（暗杠）!`);
              audioManager.playSfx('rain.mp3');
            } else if (gangType === C.GangType.GANG_TYPE_WAN_GANG) {
              removeFirst(seat.pengs, tile);
              seat.wanGangs.push(tile);
              if (seatIdx === this.mySeatIndex) {
                removeFirst(seat.holds, tile);
              } else {
                seat.holdsCount = Math.max(0, seat.holdsCount - 1);
              }
              this.showEfxBanner(`${seat.nickname} 刮风（弯杠）!`);
              audioManager.playSfx('guafeng.mp3');
            } else {
              seat.dianGangs.push(tile);
              if (seatIdx === this.mySeatIndex) {
                for (let k = 0; k < 3; k++) removeFirst(seat.holds, tile);
              } else {
                seat.holdsCount = Math.max(0, seat.holdsCount - 3);
              }
              this.showEfxBanner(`${seat.nickname} 刮风（点杠）!`);
              audioManager.playSfx('guafeng.mp3');
            }
            if (seatIdx === this.mySeatIndex) {
              seat.holds = sortHoldsByQue(seat.holds, seat.dingQueSuit);
              seat.holdsCount = seat.holds.length;
            }
          }
          this.lastChuSeat = -1;
          this.lastChuPai = -1;
          this.clearActionPrompt();
          audioManager.playActionVoice('gang');
          break;
        }
        case MsgId.ROOM_HU_PUSH: {
          const push = C.RoomHuPush.decode(body);
          const seatIdx = Number(push.seatIndex ?? -1);
          const fromSeatIdx = Number(push.fromSeat ?? -1);
          const tile = Number(push.huTile);
          if (seatIdx >= 0 && seatIdx < 4) {
            const seat = this.seats[seatIdx];
            seat.hued = true;
            seat.isZimo = !!push.isZimo;
            seat.huTiles.push(tile);
            if (push.isZimo && seatIdx === this.mySeatIndex) {
              removeFirst(seat.holds, tile);
              seat.holdsCount = seat.holds.length;
            }
            this.showEfxBanner(push.isZimo ? `${seat.nickname} 自摸胡牌!` : `${seat.nickname} 胡牌!`);
          }
          // 抢杠胡被胡时，立即从弯杠者客户端手牌中摘除该牌并清空待杠标记
          if (!push.isZimo && fromSeatIdx >= 0 && fromSeatIdx < 4 && fromSeatIdx === this.pendingHanGangSeat) {
            const robbedSeat = this.seats[fromSeatIdx];
            if (fromSeatIdx === this.mySeatIndex) {
              removeFirst(robbedSeat.holds, tile);
              robbedSeat.holds = sortHoldsByQue(robbedSeat.holds, robbedSeat.dingQueSuit);
              robbedSeat.holdsCount = robbedSeat.holds.length;
              this.lastMoPaiTile = -1;
            } else {
              robbedSeat.holdsCount = Math.max(0, robbedSeat.holdsCount - 1);
            }
            this.pendingHanGangSeat = -1;
          }
          if (!push.isZimo) {
            this.lastChuSeat = -1;
            this.lastChuPai = -1;
          }
          this.clearActionPrompt();
          audioManager.playActionVoice(push.isZimo ? 'zimo' : 'hu');
          break;
        }
        case MsgId.ROOM_GUO_NOTIFY_PUSH: {
          const push = C.RoomGuoNotifyPush.decode(body);
          const seatIdx = Number(push.seatIndex ?? -1);
          const tile = Number(push.tile);
          if (seatIdx >= 0 && seatIdx < 4) {
            this.seats[seatIdx].folds.push(tile);
          }
          if (this.lastChuSeat === seatIdx && this.lastChuPai === tile) {
            this.lastChuSeat = -1;
            this.lastChuPai = -1;
          }
          break;
        }
        case MsgId.ROOM_GUO_RESULT_PUSH: {
          this.clearActionPrompt();
          break;
        }
        case MsgId.ROOM_GUO_HU_PUSH: {
          const push = C.RoomGuoHuPush.decode(body);
          auth.showToast(push.message || '过胡：未轮到摸牌前不能胡牌');
          break;
        }
        case MsgId.ROOM_ROUND_OVER_PUSH: {
          const push = C.RoomRoundOverPush.decode(body);
          this.phase = C.RoomPhase.ROOM_PHASE_ROUND_END;
          this.clearActionPrompt();
          this.dissolveNotice.active = false;
          for (const r of push.results || []) {
            const idx = Number(r.seatIndex ?? -1);
            if (idx >= 0 && idx < 4) {
              this.seats[idx].score = Number(r.totalScore || 0);
              this.seats[idx].holds = [...(r.holds || [])];
              this.seats[idx].holdsCount = this.seats[idx].holds.length;
            }
          }
          this.roundOver = push;
          const myRes = (push.results || []).find((r) => Number(r.seatIndex) === this.mySeatIndex);
          if (myRes && Number(myRes.score || 0) >= 0) {
            audioManager.playSfx('win.mp3');
          } else {
            audioManager.playSfx('lose.mp3');
          }
          break;
        }
        case MsgId.ROOM_GAME_SYNC_PUSH: {
          const push = C.RoomGameSyncPush.decode(body);
          this.phase = Number(push.phase ?? 0);
          this.remainMjCount = Number(push.remainMjCount || 0);
          this.buttonSeat = Number(push.buttonSeat || 0);
          this.turnSeat = Number(push.turnSeat ?? -1);
          this.lastChuPai = Number(push.lastChuPai ?? -1);
          this.lastChuSeat = Number(push.lastChuSeat ?? -1);
          this.pendingHanGangSeat = -1;
          this.huanPaiMethod = Number(push.huanPaiMethod || 0);
          for (const st of push.seats || []) {
            const idx = Number(st.seatIndex ?? -1);
            if (idx >= 0 && idx < 4) {
              const target = this.seats[idx];
              target.holdsCount = Number(st.holdsCount || 0);
              target.dingQueSuit = Number(st.dingQueSuit || 0);
              target.holds = sortHoldsByQue([...(st.holds || [])], target.dingQueSuit);
              target.folds = [...(st.folds || [])];
              target.pengs = [...(st.pengs || [])];
              target.anGangs = [...(st.anGangs || [])];
              target.dianGangs = [...(st.dianGangs || [])];
              target.wanGangs = [...(st.wanGangs || [])];
              target.hued = !!st.hued;
              target.isZimo = !!st.isZimo;
              target.huTiles = (st.huInfoList || []).filter((h) => h.isHuPai).map((h) => Number(h.tile));
              target.huanPaiDone = !!st.huanPaiDone;
              target.huanTiles = [...(st.huanTiles || [])];
            }
          }
          if (push.pendingAction && (push.pendingAction.canPeng || push.pendingAction.canGang || push.pendingAction.canHu)) {
            this.actionPrompt = {
              visible: true,
              targetTile: Number(push.pendingAction.targetTile ?? -1),
              canPeng: !!push.pendingAction.canPeng,
              canGang: !!push.pendingAction.canGang,
              gangTiles: [...(push.pendingAction.gangTiles || [])],
              canHu: !!push.pendingAction.canHu,
            };
          } else {
            this.clearActionPrompt();
          }
          if (push.dissolveNotice && Number(push.dissolveNotice.remainSec || 0) > 0) {
            this.applyDissolveNotice(push.dissolveNotice);
          }
          if (this.phase === C.RoomPhase.ROOM_PHASE_PLAYING && this.turnSeat >= 0) {
            this.startTurnCountdown(lubanTables.TbGlobalConfig.turnCountdownSec || 15);
          }
          break;
        }
        case MsgId.ROOM_DISSOLVE_NOTICE_PUSH: {
          const push = C.RoomDissolveNoticePush.decode(body);
          this.applyDissolveNotice(push);
          break;
        }
        case MsgId.ROOM_DISSOLVE_CANCEL_PUSH: {
          const push = C.RoomDissolveCancelPush.decode(body);
          this.dissolveNotice.active = false;
          if (this.dissolveTimerId) {
            window.clearInterval(this.dissolveTimerId);
            this.dissolveTimerId = 0;
          }
          const rejector = this.seats[Number(push.rejectSeat ?? -1)];
          auth.showToast(`${rejector?.nickname || '有玩家'} 拒绝解散房间，牌局继续`);
          break;
        }
        case MsgId.ROOM_CHAT_PUSH: {
          const push = C.RoomChatPush.decode(body);
          const idx = Number(push.seatIndex ?? -1);
          this.pushSeatBubble(idx, 'text', push.content || '');
          this.appendChatLog(idx, 'text', push.content || '');
          break;
        }
        case MsgId.ROOM_QUICK_CHAT_PUSH: {
          const push = C.RoomQuickChatPush.decode(body);
          const idx = Number(push.seatIndex ?? -1);
          const cfg = lubanTables.TbQuickChatConfig.get(Number(push.chatId));
          const text = cfg?.content || `快捷语 #${push.chatId}`;
          if (cfg?.soundFile) audioManager.playQuickChat(cfg.soundFile);
          this.pushSeatBubble(idx, 'text', text);
          this.appendChatLog(idx, 'quick', text);
          break;
        }
        case MsgId.ROOM_EMOJI_PUSH: {
          const push = C.RoomEmojiPush.decode(body);
          const idx = Number(push.seatIndex ?? -1);
          const emoji = EMOJI_LIST.find((e) => e.id === Number(push.emojiId));
          this.pushSeatBubble(idx, 'emoji', emoji ? emoji.icon : '😄', Number(push.emojiId));
          this.appendChatLog(idx, 'emoji', emoji ? `${emoji.icon} ${emoji.label}` : '表情');
          break;
        }
        case MsgId.ROOM_VOICE_PUSH: {
          const push = C.RoomVoicePush.decode(body);
          const idx = Number(push.seatIndex ?? -1);
          const sec = Math.max(1, Math.round(Number(push.durationMs || 1000) / 1000));
          this.pushSeatBubble(idx, 'voice', `🎤 语音 ${sec}"`);
          this.appendChatLog(idx, 'voice', `语音消息 (${sec}秒)`);
          if (push.audioData && push.audioData.length > 0 && !audioManager.muted) {
            try {
              const bytes = new Uint8Array(push.audioData);
              const blob = new Blob([bytes], { type: push.mimeType || 'audio/webm' });
              const url = URL.createObjectURL(blob);
              const audio = new Audio(url);
              audio.volume = audioManager.sfxVolume;
              audio.onended = () => URL.revokeObjectURL(url);
              audio.play().catch(() => URL.revokeObjectURL(url));
            } catch {
              // ignore unsupported audio codec
            }
          }
          break;
        }
      }
    },

    applyDissolveNotice(push: simplegoactor.client.IRoomDissolveNoticePush): void {
      this.dissolveNotice = {
        active: true,
        remainSec: Number(push.remainSec || 60),
        initiatorSeat: Number(push.initiatorSeat ?? -1),
        states: [...(push.states || [false, false, false, false])],
      };
      if (this.dissolveTimerId) window.clearInterval(this.dissolveTimerId);
      this.dissolveTimerId = window.setInterval(() => {
        if (this.dissolveNotice.active && this.dissolveNotice.remainSec > 0) {
          this.dissolveNotice.remainSec--;
        }
      }, 1000);
    },

    pushSeatBubble(seatIndex: number, kind: 'text' | 'emoji' | 'voice', text: string, emojiId?: number): void {
      if (seatIndex < 0 || seatIndex >= 4) return;
      const expiresAt = Date.now() + 3600;
      this.chatBubbles = {
        ...this.chatBubbles,
        [seatIndex]: { kind, text, emojiId, expiresAt },
      };
      window.setTimeout(() => {
        const cur = this.chatBubbles[seatIndex];
        if (cur && cur.expiresAt === expiresAt) {
          const copy = { ...this.chatBubbles };
          delete copy[seatIndex];
          this.chatBubbles = copy;
        }
      }, 3700);
    },

    appendChatLog(seatIndex: number, kind: 'text' | 'quick' | 'emoji' | 'voice', content: string): void {
      const seat = this.seats[seatIndex];
      const now = new Date();
      const timeText = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      this.chatLogs.push({
        id: this.chatLogSeq++,
        seatIndex,
        nickname: seat?.nickname || `座位${seatIndex + 1}`,
        kind,
        content,
        timeText,
      });
      if (this.chatLogs.length > 60) {
        this.chatLogs.shift();
      }
    },
  },
});
