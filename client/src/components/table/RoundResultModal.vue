<template>
  <div class="modal-mask">
    <div class="modal-box result-modal">
      <div class="modal-header">
        <h3>
          第 {{ roomStore.numOfGames }} / {{ roomStore.conf?.maxGames }} 局结算
          <span v-if="roundOver.forceEnd" class="force-tag">（提前解散）</span>
        </h3>
      </div>

      <div class="result-body">
        <div v-for="r in roundOver.results || []" :key="r.seatIndex || 0" class="seat-res-card">
          <div class="res-top">
            <div class="res-user">
              <span class="r-name">{{ r.nickname || `座位${Number(r.seatIndex) + 1}` }}</span>
              <span v-if="Number(r.seatIndex) === roomStore.buttonSeat" class="badge-zhuang">庄</span>
              <span v-if="r.hued" class="badge-hu">{{ formatPattern(r) }}</span>
              <span v-for="tag in collectTags(r)" :key="tag" class="badge-fan">{{ tag }}</span>
            </div>
            <div class="res-scores">
              <span class="r-delta" :class="Number(r.score || 0) >= 0 ? 'pos' : 'neg'">
                本局 {{ Number(r.score || 0) >= 0 ? `+${r.score}` : r.score }}
              </span>
              <span class="r-total">总分 {{ r.totalScore }}</span>
            </div>
          </div>

          <div class="res-tiles">
            <!-- 碰/杠副露 -->
            <div v-for="(t, i) in r.pengs || []" :key="`p-${i}`" class="meld-grp">
              <MahjongTile v-for="k in 3" :key="k" :tile-id="t" perspective="bottom" :scale="0.72" />
            </div>
            <div v-for="(t, i) in r.anGangs || []" :key="`ag-${i}`" class="meld-grp">
              <MahjongTile v-for="k in 4" :key="k" :tile-id="t" perspective="bottom" :scale="0.72" />
            </div>
            <div v-for="(t, i) in [...(r.dianGangs || []), ...(r.wanGangs || [])]" :key="`mg-${i}`" class="meld-grp">
              <MahjongTile v-for="k in 4" :key="k" :tile-id="t" perspective="bottom" :scale="0.72" />
            </div>
            <!-- 摊牌手牌 -->
            <div class="hand-grp">
              <MahjongTile
                v-for="(t, idx) in r.holds || []"
                :key="`h-${idx}`"
                :tile-id="t"
                perspective="bottom"
                :scale="0.78"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="result-footer">
        <button v-if="roundOver.isRoomOver" class="btn-gold" @click="openFinal">
          查看大局总结算
        </button>
        <button v-else class="btn-gold" :disabled="readying" @click="onReadyNext">
          {{ readying ? '已准备...' : '继续下一局（准备）' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { simplegoactor } from '../../proto/clientProto';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useRoomStore } from '../../stores/roomStore';
import MahjongTile from './MahjongTile.vue';

const C = simplegoactor.client;
const props = defineProps<{ roundOver: simplegoactor.client.IRoomRoundOverPush }>();

const authStore = useAuthStore();
const roomStore = useRoomStore();
const readying = ref(false);

function formatPattern(r: simplegoactor.client.IRoundSeatResult): string {
  const pMap: Record<number, string> = {
    [C.HuPattern.HU_PATTERN_NORMAL]: '平胡',
    [C.HuPattern.HU_PATTERN_DUIDUI]: '对对胡',
    [C.HuPattern.HU_PATTERN_SEVEN_PAIRS]: '七对',
    [C.HuPattern.HU_PATTERN_LONG_7PAIRS]: '龙七对',
    [C.HuPattern.HU_PATTERN_JIANG_DUI]: '将对',
    [C.HuPattern.HU_PATTERN_JIANG_7PAIRS]: '将七对',
  };
  const base = pMap[Number(r.pattern || 0)] || '胡牌';
  const huCount = (r.huInfoList || []).filter((h) => h.isHuPai).length;
  if (huCount > 1) return `${base} ×${huCount}胡`;
  return `${base} ${r.fan || 0}番`;
}

function collectTags(r: simplegoactor.client.IRoundSeatResult): string[] {
  const tags: string[] = [];
  if (r.isQingYiSe) tags.push('清一色');
  if (r.isMenQing) tags.push('门清');
  if (r.isZhongZhang) tags.push('中张');
  if (r.isJinGouHu) tags.push('金钩胡');
  if (r.isHaiDiHu) tags.push('海底捞月');
  if (r.isTianHu) tags.push('天胡');
  if (r.isDiHu) tags.push('地胡');
  if (r.isGangHu) tags.push('杠上花/炮');
  if (r.isQiangGang) tags.push('抢杠胡');
  if (Number(r.numOfGen || 0) > 0) tags.push(`${r.numOfGen}根`);
  return tags;
}

async function onReadyNext() {
  audioManager.playClick();
  readying.value = true;
  try {
    await roomStore.sendReady();
  } catch (err) {
    authStore.showToast((err as Error).message);
    readying.value = false;
  }
}

function openFinal() {
  audioManager.playClick();
  roomStore.showFinalResult = true;
}
</script>

<style scoped>
.result-modal {
  width: 920px;
  max-height: 86%;
  display: flex;
  flex-direction: column;
}

.force-tag {
  color: #f87171;
  font-size: 13px;
}

.result-body {
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
}

.seat-res-card {
  background: rgba(15, 23, 42, 0.58);
  border: 1px solid rgba(251, 191, 36, 0.25);
  border-radius: 10px;
  padding: 10px 14px;
}

.res-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.res-user {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.r-name {
  font-weight: 700;
  font-size: 14px;
  color: #f8fafc;
}

.badge-zhuang {
  background: #dc2626;
  color: #fef08a;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 4px;
}

.badge-hu {
  background: #d97706;
  color: #fef3c7;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 4px;
}

.badge-fan {
  background: rgba(56, 189, 248, 0.2);
  color: #bae6fd;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
}

.res-scores {
  display: flex;
  align-items: center;
  gap: 14px;
}

.r-delta {
  font-size: 17px;
  font-weight: 800;
}

.pos {
  color: #4ade80;
}

.neg {
  color: #f87171;
}

.r-total {
  font-size: 13px;
  color: #fde68a;
}

.res-tiles {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 10px;
}

.meld-grp,
.hand-grp {
  display: flex;
  gap: 1px;
}

.result-footer {
  display: flex;
  justify-content: center;
  padding: 14px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
