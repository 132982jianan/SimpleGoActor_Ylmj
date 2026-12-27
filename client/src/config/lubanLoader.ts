import { Tables } from './gen/schema';
import tbGlobalConfig from './json/tbglobalconfig.json';
import tbRoomRuleConfig from './json/tbroomruleconfig.json';
import tbFanTypeConfig from './json/tbfantypeconfig.json';
import tbQuickChatConfig from './json/tbquickchatconfig.json';
import tbRandomNameConfig from './json/tbrandomnameconfig.json';
import tileAtlasRaw from './tileAtlas.json';

const JSON_MAP: Record<string, unknown> = {
  tbglobalconfig: tbGlobalConfig,
  tbroomruleconfig: tbRoomRuleConfig,
  tbfantypeconfig: tbFanTypeConfig,
  tbquickchatconfig: tbQuickChatConfig,
  tbrandomnameconfig: tbRandomNameConfig,
};

export const lubanTables = new Tables((file: string) => {
  const data = JSON_MAP[file];
  if (!data) {
    throw new Error(`Missing Luban JSON table: ${file}`);
  }
  return data;
});

export interface SpriteFrame {
  x: number;
  y: number;
  w: number;
  h: number;
  rotated: boolean;
}

export interface SpriteSheetMeta {
  sheet: string;
  sheetW: number;
  sheetH: number;
  frames: Record<string, SpriteFrame>;
}

export type TileAtlasKey = 'my' | 'bottom' | 'left' | 'right' | 'empty';

export const tileAtlas = tileAtlasRaw as Record<TileAtlasKey, SpriteSheetMeta>;

/**
 * 将服务端麻将牌 ID (0~26) 转换为原版纹理名：
 * 0~8: 1~9筒 (dot_1..9), 9~17: 1~9条 (bamboo_1..9), 18~26: 1~9万 (character_1..9)
 */
export function tileIdToSpriteBase(tileId: number): string {
  if (tileId >= 0 && tileId <= 8) {
    return `dot_${tileId + 1}`;
  }
  if (tileId >= 9 && tileId <= 17) {
    return `bamboo_${tileId - 8}`;
  }
  if (tileId >= 18 && tileId <= 26) {
    return `character_${tileId - 17}`;
  }
  return 'dot_1';
}

export function tileIdToLabel(tileId: number): string {
  const numCN = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (tileId >= 0 && tileId <= 8) return `${numCN[tileId]}筒`;
  if (tileId >= 9 && tileId <= 17) return `${numCN[tileId - 9]}条`;
  if (tileId >= 18 && tileId <= 26) return `${numCN[tileId - 18]}万`;
  return '?';
}

export function tileIdToSuit(tileId: number): 1 | 2 | 3 {
  if (tileId >= 0 && tileId <= 8) return 1; // 筒
  if (tileId >= 9 && tileId <= 17) return 2; // 条
  return 3; // 万
}

export function suitToName(suit: number): string {
  if (suit === 1) return '筒';
  if (suit === 2) return '条';
  if (suit === 3) return '万';
  return '';
}

export function generateRandomNickname(): string {
  const list = lubanTables.TbRandomNameConfig.getDataList();
  const prefixes = list.filter((it) => it.partType === 1);
  const suffixes = list.filter((it) => it.partType === 2);
  if (prefixes.length === 0 || suffixes.length === 0) {
    return `雀友${Math.floor(1000 + Math.random() * 9000)}`;
  }
  const p = prefixes[Math.floor(Math.random() * prefixes.length)].text;
  const s = suffixes[Math.floor(Math.random() * suffixes.length)].text;
  return `${p}${s}`;
}
