export interface PortalLoginPayload {
  loginType: 1 | 2;
  loginName?: string;
  wxCode?: string;
}

export interface PortalLoginResult {
  ok: boolean;
  loginType: number;
  loginName: string;
  token: string;
  expireAtMs: number;
  gameWsUrl: string;
  gameNodeId: number;
  serverTimeMs: number;
  minClientVersion?: string;
  clusterReady?: boolean;
}

export interface BulletinEntry {
  bulletinId: number;
  type: number;
  title: string;
  content: string;
  weight: number;
  beginTime: number;
  endTime: number;
}

interface RawPortalLoginResp {
  ok?: boolean;
  loginType?: number;
  loginName?: string;
  token?: string;
  expireAtMs?: number;
  gameNodeId?: number;
  wsUrl?: string;
  serverTimeMs?: number;
  minClientVersion?: string;
  clusterReady?: boolean;
  error?: string;
  message?: string;
}

interface RawPortalBulletinsResp {
  serverTimeMs?: number;
  items?: BulletinEntry[];
}

export async function portalLogin(payload: PortalLoginPayload): Promise<PortalLoginResult> {
  const resp = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = (await resp.json()) as RawPortalLoginResp;
  if (!resp.ok || !json.ok || !json.token || !json.wsUrl) {
    throw new Error(json.error || json.message || `登录请求失败（HTTP ${resp.status}）`);
  }
  return {
    ok: true,
    loginType: json.loginType ?? payload.loginType,
    loginName: json.loginName ?? payload.loginName ?? '',
    token: json.token,
    expireAtMs: json.expireAtMs ?? 0,
    gameWsUrl: json.wsUrl,
    gameNodeId: json.gameNodeId ?? 1,
    serverTimeMs: json.serverTimeMs ?? Date.now(),
    minClientVersion: json.minClientVersion,
    clusterReady: json.clusterReady,
  };
}

export async function fetchPortalBulletins(): Promise<BulletinEntry[]> {
  try {
    const resp = await fetch('/api/bulletins');
    if (!resp.ok) return [];
    const json = (await resp.json()) as RawPortalBulletinsResp;
    return Array.isArray(json.items) ? json.items : [];
  } catch {
    return [];
  }
}
