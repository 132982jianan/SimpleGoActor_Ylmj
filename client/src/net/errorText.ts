import { simplegoactor } from '../proto/clientProto';

const E = simplegoactor.client.ErrorCode;

const ERROR_TEXT_MAP: Record<number, string> = {
  [E.ERROR_CODE_OK]: '成功',
  [E.ERROR_CODE_UNKNOWN]: '未知系统错误',
  [E.ERROR_CODE_INVALID_PARAM]: '请求参数不合法',
  [E.ERROR_CODE_NOT_LOGGED_IN]: '尚未完成登录认证',
  [E.ERROR_CODE_SERVICE_UNAVAILABLE]: '游戏服务暂不可用，请稍后重试',
  [E.ERROR_CODE_CONFIG_NOT_FOUND]: '玩法配置未找到',
  [E.LOGIN_INVALID_ACCOUNT]: '账号格式不合法（需为 2~32 位字母/数字/下划线）',
  [E.LOGIN_TOKEN_INVALID]: '登录凭证无效或已过期，请重新登录',
  [E.LOGIN_ACCOUNT_BLOCKED]: '该账号已被封禁',
  [E.LOGIN_ALREADY_ONLINE]: '账号已在其他设备登录',
  [E.LOGIN_NEED_CREATE_ROLE]: '请先创建角色',
  [E.ROLE_ALREADY_EXISTS]: '该账号已创建过角色',
  [E.ROLE_NICKNAME_INVALID]: '昵称长度需在 1~16 个字符之间',
  [E.LOBBY_GEMS_NOT_ENOUGH]: '房卡不足，请在 Insight 后台补充房卡',
  [E.LOBBY_ALREADY_IN_ROOM]: '您已在未结束的房间中，请先返回或退出原房间',
  [E.LOBBY_NOT_IN_ROOM]: '您当前不在任何房间内',
  [E.LOBBY_ROOM_NOT_FOUND]: '房间号不存在或已解散',
  [E.LOBBY_ROOM_FULL]: '房间人数已满（4/4）',
  [E.LOBBY_ROOM_CONF_INVALID]: '房间规则配置无效',
  [E.LOBBY_HISTORY_NOT_FOUND]: '战绩或录像记录不存在',
  [E.ROOM_GAME_ALREADY_BEGAN]: '对局已开始，请发起投票解散',
  [E.ROOM_GAME_NOT_BEGAN]: '牌局尚未开始，无法发起投票解散',
  [E.ROOM_NOT_CREATOR]: '只有房主可以执行此操作',
  [E.ROOM_CREATOR_MUST_DISMISS]: '房主在未开局时不可直接离开，请使用解散房间',
  [E.ROOM_STATE_INVALID]: '当前牌桌阶段不允许执行此操作',
  [E.ROOM_NOT_YOUR_TURN]: '尚未轮到您出牌',
  [E.ROOM_INVALID_TILE]: '手牌中不存在该牌',
  [E.ROOM_HUAN_PAI_INVALID]: '换三张必须选择 3 张同花色手牌',
  [E.ROOM_DING_QUE_INVALID]: '定缺花色非法或您已完成定缺',
  [E.ROOM_MUST_DISCARD_QUE_FIRST]: '您还有定缺花色的手牌，请先打完缺门牌',
  [E.ROOM_ACTION_NOT_AVAILABLE]: '当前无可执行的碰/杠/胡/过操作',
  [E.ROOM_DISSOLVE_ALREADY_ACTIVE]: '房间正在进行解散投票，请勿重复发起',
  [E.ROOM_DISSOLVE_NOT_ACTIVE]: '当前没有进行中的解散投票',
  [E.ROOM_BOT_DISABLED]: '当前未开启 AI 调试机器人功能',
  [E.ROOM_BOT_NOT_FOUND]: '房间内没有可移除的 AI 机器人',
  [E.CHAT_CONTENT_INVALID]: '聊天内容为空或超出长度限制',
  [E.CHAT_QUICK_ID_INVALID]: '快捷短语编号无效',
  [E.CHAT_EMOJI_ID_INVALID]: '表情编号无效',
  [E.CHAT_VOICE_INVALID]: '语音数据为空、超时长或超出体积上限',
};

export function getErrorText(code: number | null | undefined, fallback?: string): string {
  if (!code) return '';
  return ERROR_TEXT_MAP[code] || fallback || `操作失败（错误码 ${code}）`;
}
