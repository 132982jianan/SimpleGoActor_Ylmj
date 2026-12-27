<template>
  <div class="table-view">
    <!-- 顶部房间信息 HUD -->
    <header class="table-hud">
      <div class="hud-left">
        <span class="hud-room" title="点击复制房间号" @click="copyRoomId">
          房号 <strong>{{ roomStore.roomId }}</strong> 📋
        </span>
        <span class="hud-tag">
          {{ roomStore.conf?.gameType === 2 ? '血流成河' : '血战到底' }}
        </span>
        <span class="hud-round">
          第 {{ roomStore.numOfGames }} / {{ roomStore.conf?.maxGames || 4 }} 局
        </span>
        <span class="hud-rules">{{ ruleSummary }}</span>
      </div>

      <div class="hud-right">
        <span v-if="roomStore.sameIpWarning" class="ip-warn" :title="roomStore.sameIpWarning">
          ⚠ 同IP提示
        </span>
        <button v-if="!roomStore.isReplay" class="hud-btn" @click="showChat = true">💬 聊天</button>
        <button class="hud-btn" @click="showSettings = true">⚙ 设置</button>
      </div>
    </header>

    <!-- 对家 (Top) -->
    <div class="zone-top">
      <SeatPanel
        :seat="rel.top"
        position="top"
        :is-banker="rel.top.seatIndex === roomStore.buttonSeat && roomStore.phase !== 0"
        :is-turn="rel.top.seatIndex === roomStore.turnSeat && roomStore.phase === 3"
        :show-ready="roomStore.phase === 0 || roomStore.phase === 4"
        :bubble="roomStore.chatBubbles[rel.top.seatIndex]"
      />
      <div class="top-cards">
        <div class="melds-row">
          <div v-for="(t, i) in rel.top.pengs" :key="`tp-${i}`" class="meld-pack">
            <MahjongTile v-for="k in 3" :key="k" :tile-id="t" perspective="bottom" :scale="0.62" />
          </div>
          <div v-for="(t, i) in rel.top.anGangs" :key="`tag-${i}`" class="meld-pack">
            <MahjongTile perspective="back-flat-up" :scale="0.72" />
            <MahjongTile perspective="back-flat-up" :scale="0.72" />
            <MahjongTile perspective="back-flat-up" :scale="0.72" />
            <MahjongTile :tile-id="t" perspective="bottom" :scale="0.62" />
          </div>
          <div v-for="(t, i) in [...rel.top.dianGangs, ...rel.top.wanGangs]" :key="`tmg-${i}`" class="meld-pack">
            <MahjongTile v-for="k in 4" :key="k" :tile-id="t" perspective="bottom" :scale="0.62" />
          </div>
        </div>
        <div class="top-hand">
          <template v-if="roomStore.isReplay && rel.top.holds.length > 0">
            <MahjongTile v-for="(t, idx) in rel.top.holds" :key="`th-${idx}`" :tile-id="t" perspective="bottom" :scale="0.68" />
          </template>
          <template v-else>
            <MahjongTile v-for="n in rel.top.holdsCount" :key="`tb-${n}`" perspective="back-up" :scale="0.78" />
          </template>
        </div>
      </div>
    </div>

    <!-- 上家 (Left) -->
    <div class="zone-left">
      <SeatPanel
        :seat="rel.left"
        position="left"
        :is-banker="rel.left.seatIndex === roomStore.buttonSeat && roomStore.phase !== 0"
        :is-turn="rel.left.seatIndex === roomStore.turnSeat && roomStore.phase === 3"
        :show-ready="roomStore.phase === 0 || roomStore.phase === 4"
        :bubble="roomStore.chatBubbles[rel.left.seatIndex]"
      />
      <div class="side-hand-col">
        <template v-if="roomStore.isReplay && rel.left.holds.length > 0">
          <MahjongTile v-for="(t, idx) in rel.left.holds" :key="`lh-${idx}`" :tile-id="t" perspective="left" :scale="0.68" />
        </template>
        <template v-else>
          <MahjongTile v-for="n in Math.min(rel.left.holdsCount, 14)" :key="`lb-${n}`" perspective="back-left" :scale="0.68" class="side-overlap" />
        </template>
      </div>
      <div class="side-melds">
        <div v-for="(t, i) in rel.left.pengs" :key="`lp-${i}`" class="meld-chip">碰 {{ tileIdToLabel(t) }}</div>
        <div v-for="(t, i) in [...rel.left.anGangs, ...rel.left.dianGangs, ...rel.left.wanGangs]" :key="`lg-${i}`" class="meld-chip gang">杠 {{ tileIdToLabel(t) }}</div>
      </div>
    </div>

    <!-- 下家 (Right) -->
    <div class="zone-right">
      <SeatPanel
        :seat="rel.right"
        position="right"
        :is-banker="rel.right.seatIndex === roomStore.buttonSeat && roomStore.phase !== 0"
        :is-turn="rel.right.seatIndex === roomStore.turnSeat && roomStore.phase === 3"
        :show-ready="roomStore.phase === 0 || roomStore.phase === 4"
        :bubble="roomStore.chatBubbles[rel.right.seatIndex]"
      />
      <div class="side-hand-col">
        <template v-if="roomStore.isReplay && rel.right.holds.length > 0">
          <MahjongTile v-for="(t, idx) in rel.right.holds" :key="`rh-${idx}`" :tile-id="t" perspective="right" :scale="0.68" />
        </template>
        <template v-else>
          <MahjongTile v-for="n in Math.min(rel.right.holdsCount, 14)" :key="`rb-${n}`" perspective="back-right" :scale="0.68" class="side-overlap" />
        </template>
      </div>
      <div class="side-melds">
        <div v-for="(t, i) in rel.right.pengs" :key="`rp-${i}`" class="meld-chip">碰 {{ tileIdToLabel(t) }}</div>
        <div v-for="(t, i) in [...rel.right.anGangs, ...rel.right.dianGangs, ...rel.right.wanGangs]" :key="`rg-${i}`" class="meld-chip gang">杠 {{ tileIdToLabel(t) }}</div>
      </div>
    </div>

    <!-- 中央弃牌河 + 罗盘 -->
    <div class="center-arena">
      <!-- 对家弃牌河 -->
      <div class="river river-top">
        <MahjongTile v-for="(t, i) in rel.top.folds" :key="`ft-${i}`" :tile-id="t" perspective="bottom" :scale="0.62" />
      </div>

      <div class="arena-middle">
        <!-- 上家弃牌河 -->
        <div class="river river-left">
          <MahjongTile v-for="(t, i) in rel.left.folds" :key="`fl-${i}`" :tile-id="t" perspective="left" :scale="0.66" />
        </div>

        <!-- 中心罗盘与刚打出的牌 -->
        <div class="compass-box">
          <div class="compass-arrow arr-top" :class="{ lit: isTurnRelative('top') }">▲</div>
          <div class="compass-mid">
            <span class="compass-arrow arr-left" :class="{ lit: isTurnRelative('left') }">◀</span>
            <div class="compass-core">
              <div class="remain-num">{{ roomStore.remainMjCount }}</div>
              <div class="remain-lbl">剩张</div>
              <div v-if="roomStore.phase === 3" class="turn-sec">{{ roomStore.turnCountdown }}s</div>
            </div>
            <span class="compass-arrow arr-right" :class="{ lit: isTurnRelative('right') }">▶</span>
          </div>
          <div class="compass-arrow arr-bottom" :class="{ lit: isTurnRelative('bottom') }">▼</div>

          <!-- 最新刚打出的醒目大牌（按出牌者相对方位弹出） -->
          <div v-if="roomStore.lastChuPai >= 0" class="last-discard-pop" :class="`pop-${lastDiscardSide}`">
            <MahjongTile :tile-id="roomStore.lastChuPai" perspective="my" :scale="0.64" highlight />
            <span class="last-discard-who">{{ roomStore.seats[roomStore.lastChuSeat]?.nickname }}</span>
          </div>
        </div>

        <!-- 下家弃牌河 -->
        <div class="river river-right">
          <MahjongTile v-for="(t, i) in rel.right.folds" :key="`fr-${i}`" :tile-id="t" perspective="right" :scale="0.66" />
        </div>
      </div>

      <!-- 己方弃牌河 -->
      <div class="river river-bottom">
        <MahjongTile v-for="(t, i) in rel.bottom.folds" :key="`fb-${i}`" :tile-id="t" perspective="bottom" :scale="0.66" />
      </div>
    </div>

    <!-- 未开局等待/准备/AI 机器人调试条 -->
    <div v-if="!roomStore.isReplay && roomStore.phase === 0" class="idle-overlay">
      <div class="idle-panel">
        <div class="idle-title">等待 4 位玩家入座并准备开局</div>
        <div class="idle-btns">
          <button v-if="!rel.bottom.ready" class="btn-gold btn-ready" @click="onReady">
            ✔ 准备开局
          </button>
          <span v-else class="already-ready">✔ 您已准备，等待其他玩家...</span>
        </div>

        <div v-if="roomStore.isCreator && roomStore.numOfGames === 0" class="bot-bar">
          <span class="bot-bar-lbl">房主调试：</span>
          <button v-if="roomStore.hasEmptySeat" class="btn-bot" @click="onAddBot(false)">+1 AI 机器人</button>
          <button v-if="roomStore.hasEmptySeat" class="btn-bot btn-bot-all" @click="onAddBot(true)">一键补满 AI</button>
          <button v-if="roomStore.hasAnyBot" class="btn-bot btn-bot-rm" @click="onRemoveBot(true)">清空 AI</button>
          <button class="btn-bot btn-bot-exit" @click="onDismiss">解散房间</button>
        </div>
        <div v-else-if="roomStore.numOfGames === 0" class="bot-bar">
          <button class="btn-bot btn-bot-exit" @click="onLeave">退出房间</button>
        </div>
      </div>
    </div>

    <!-- 换三张阶段提示条 -->
    <div v-if="!roomStore.isReplay && roomStore.phase === 1" class="phase-overlay">
      <div class="phase-card">
        <template v-if="!rel.bottom.huanPaiDone">
          <div class="phase-title">
            换三张：请在下方手牌选择 <strong>3 张同花色</strong> 手牌（已选 {{ huanSelectedIndices.length }}/3）
          </div>
          <div class="phase-actions">
            <button class="btn-secondary" @click="applySuggestedHuan">选推荐牌</button>
            <button
              class="btn-gold"
              :disabled="huanSelectedIndices.length !== 3"
              @click="confirmHuanPai"
            >
              确认换三张
            </button>
          </div>
        </template>
        <div v-else class="phase-title">✔ 您已完成选牌，等待其他玩家换三张...</div>
      </div>
    </div>

    <!-- 定缺阶段提示条 -->
    <div v-if="!roomStore.isReplay && roomStore.phase === 2" class="phase-overlay">
      <div class="phase-card">
        <template v-if="rel.bottom.dingQueSuit <= 0">
          <div class="phase-title">请选择本局定缺花色（手牌中该花色须优先打完）</div>
          <div class="que-btns">
            <button
              class="que-pick q-dot"
              :class="{ suggested: roomStore.dingQueSuggested === 1 }"
              @click="onPickQue(1)"
            >
              定缺 · 筒 <small v-if="roomStore.dingQueSuggested === 1">推荐</small>
            </button>
            <button
              class="que-pick q-bamboo"
              :class="{ suggested: roomStore.dingQueSuggested === 2 }"
              @click="onPickQue(2)"
            >
              定缺 · 条 <small v-if="roomStore.dingQueSuggested === 2">推荐</small>
            </button>
            <button
              class="que-pick q-char"
              :class="{ suggested: roomStore.dingQueSuggested === 3 }"
              @click="onPickQue(3)"
            >
              定缺 · 万 <small v-if="roomStore.dingQueSuggested === 3">推荐</small>
            </button>
          </div>
        </template>
        <div v-else class="phase-title">✔ 您已定缺【{{ suitToName(rel.bottom.dingQueSuit) }}】，等待其他玩家定缺...</div>
      </div>
    </div>

    <!-- 碰 / 杠 / 胡 / 过 操作提示栏 -->
    <div v-if="!roomStore.isReplay && roomStore.actionPrompt.visible" class="action-bar">
      <button v-if="roomStore.actionPrompt.canHu" class="op-btn op-hu" @click="onHu">胡</button>
      <template v-if="roomStore.actionPrompt.canGang">
        <button
          v-for="gTile in gangCandidates"
          :key="`gang-${gTile}`"
          class="op-btn op-gang"
          @click="onGang(gTile)"
        >
          杠 <small v-if="gangCandidates.length > 1">{{ tileIdToLabel(gTile) }}</small>
        </button>
      </template>
      <button v-if="roomStore.actionPrompt.canPeng" class="op-btn op-peng" @click="onPeng">碰</button>
      <button class="op-btn op-guo" @click="onGuo">过</button>
    </div>

    <!-- 浮动特效横幅（碰/杠/刮风/下雨/胡） -->
    <div v-if="roomStore.efxBanner" class="efx-banner">{{ roomStore.efxBanner }}</div>

    <!-- 己方底部区：座位信息 + 副露 + 手牌 -->
    <div class="zone-bottom">
      <SeatPanel
        :seat="rel.bottom"
        position="bottom"
        :is-banker="rel.bottom.seatIndex === roomStore.buttonSeat && roomStore.phase !== 0"
        :is-turn="rel.bottom.seatIndex === roomStore.turnSeat && roomStore.phase === 3"
        :show-ready="roomStore.phase === 0 || roomStore.phase === 4"
        :bubble="roomStore.chatBubbles[rel.bottom.seatIndex]"
      />

      <div class="my-area">
        <!-- 己方碰/杠副露 -->
        <div class="my-melds">
          <div v-for="(t, i) in rel.bottom.pengs" :key="`mp-${i}`" class="meld-pack">
            <MahjongTile v-for="k in 3" :key="k" :tile-id="t" perspective="bottom" :scale="0.95" />
          </div>
          <div v-for="(t, i) in rel.bottom.anGangs" :key="`mag-${i}`" class="meld-pack">
            <MahjongTile perspective="back-flat-bottom" :scale="0.95" />
            <MahjongTile perspective="back-flat-bottom" :scale="0.95" />
            <MahjongTile perspective="back-flat-bottom" :scale="0.95" />
            <MahjongTile :tile-id="t" perspective="bottom" :scale="0.95" />
          </div>
          <div v-for="(t, i) in [...rel.bottom.dianGangs, ...rel.bottom.wanGangs]" :key="`mmg-${i}`" class="meld-pack">
            <MahjongTile v-for="k in 4" :key="k" :tile-id="t" perspective="bottom" :scale="0.95" />
          </div>
        </div>

        <!-- 己方手牌（单击选中，再击打出；换三张阶段单击勾选3张同花色） -->
        <div class="my-hand">
          <MahjongTile
            v-for="(tileId, idx) in rel.bottom.holds"
            :key="`mh-${idx}-${tileId}`"
            :tile-id="tileId"
            perspective="my"
            :scale="0.96"
            :selected="isTileSelected(idx)"
            :disabled="isTileDisabled(tileId)"
            :highlight="isTileHighlighted(tileId, idx)"
            :clickable="!roomStore.isReplay && (isMyTurnToDiscard || isHuanPaiSelecting)"
            :badge="isQueTile(tileId) ? '缺' : ''"
            :class="{ 'mo-gap': isMoGapIndex(idx) }"
            @click="onMyTileClick(tileId, idx)"
          />
        </div>
      </div>

      <div v-if="isMyTurnToDiscard && !roomStore.actionPrompt.visible" class="turn-hint">
        轮到您出牌（点击选牌，再次点击打出）
      </div>
    </div>

    <!-- 录像回放控制条 -->
    <ReplayCtrlBar v-if="roomStore.isReplay" />

    <!-- 弹窗层 -->
    <ChatVoiceModal v-if="showChat" @close="showChat = false" />
    <SettingsModal v-if="showSettings" in-table @close="showSettings = false" />
    <DissolveModal v-if="roomStore.dissolveNotice.active" />
    <RoundResultModal
      v-if="roomStore.roundOver && !roomStore.showFinalResult"
      :round-over="roomStore.roundOver"
    />
    <FinalResultModal
      v-if="roomStore.showFinalResult && roomStore.roundOver?.finalStats"
      :stats="roomStore.roundOver.finalStats"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { suitToName, tileIdToLabel, tileIdToSuit } from '../config/lubanLoader';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from '../stores/authStore';
import { useRoomStore } from '../stores/roomStore';
import MahjongTile from '../components/table/MahjongTile.vue';
import SeatPanel from '../components/table/SeatPanel.vue';
import ChatVoiceModal from '../components/table/ChatVoiceModal.vue';
import DissolveModal from '../components/table/DissolveModal.vue';
import RoundResultModal from '../components/table/RoundResultModal.vue';
import FinalResultModal from '../components/table/FinalResultModal.vue';
import ReplayCtrlBar from '../components/table/ReplayCtrlBar.vue';
import SettingsModal from '../components/lobby/SettingsModal.vue';

const authStore = useAuthStore();
const roomStore = useRoomStore();

const showChat = ref(false);
const showSettings = ref(false);
const selectedHandIdx = ref(-1);
const huanSelectedIndices = ref<number[]>([]);

const rel = computed(() => roomStore.seatByRelative);

const lastDiscardSide = computed<'bottom' | 'right' | 'top' | 'left'>(() => {
  const seat = roomStore.lastChuSeat;
  if (seat === rel.value.top.seatIndex) return 'top';
  if (seat === rel.value.left.seatIndex) return 'left';
  if (seat === rel.value.right.seatIndex) return 'right';
  return 'bottom';
});

const ruleSummary = computed(() => {
  const c = roomStore.conf;
  if (!c) return '';
  const items: string[] = [`底分${c.baseScore}`, `${c.maxFan}番封顶`];
  if (c.huanSanZhang) items.push('换三张');
  if (c.jiangDui) items.push('将对');
  if (c.menQing) items.push('门清中张');
  if (c.tianDiHu) items.push('天地胡');
  return items.join(' · ');
});

const isHuanPaiSelecting = computed(() => roomStore.phase === 1 && !rel.value.bottom.huanPaiDone);

const isMyTurnToDiscard = computed(() => {
  if (roomStore.isReplay || roomStore.phase !== 3) return false;
  if (roomStore.turnSeat !== roomStore.mySeatIndex) return false;
  // 手牌张数为 3n+2（2/5/8/11/14）时允许出牌
  return rel.value.bottom.holds.length % 3 === 2;
});

const hasQueTileInHand = computed(() => {
  const que = rel.value.bottom.dingQueSuit;
  if (que < 1 || que > 3) return false;
  return rel.value.bottom.holds.some((t) => tileIdToSuit(t) === que);
});

const gangCandidates = computed(() => {
  if (roomStore.actionPrompt.gangTiles.length > 0) {
    return roomStore.actionPrompt.gangTiles;
  }
  return roomStore.actionPrompt.targetTile >= 0 ? [roomStore.actionPrompt.targetTile] : [];
});

watch(
  () => roomStore.phase,
  (phase) => {
    selectedHandIdx.value = -1;
    if (phase === 1) {
      applySuggestedHuan();
    } else {
      huanSelectedIndices.value = [];
    }
  },
);

watch(
  () => roomStore.huanPaiSuggested,
  () => {
    if (roomStore.phase === 1) {
      applySuggestedHuan();
    }
  },
);

function isTurnRelative(pos: 'bottom' | 'right' | 'top' | 'left'): boolean {
  return roomStore.phase === 3 && rel.value[pos].seatIndex === roomStore.turnSeat;
}

function isQueTile(tileId: number): boolean {
  const que = rel.value.bottom.dingQueSuit;
  return que >= 1 && que <= 3 && tileIdToSuit(tileId) === que;
}

function isTileDisabled(tileId: number): boolean {
  if (!isMyTurnToDiscard.value) return false;
  if (!hasQueTileInHand.value) return false;
  return !isQueTile(tileId);
}

function isTileSelected(idx: number): boolean {
  if (isHuanPaiSelecting.value) {
    return huanSelectedIndices.value.includes(idx);
  }
  return selectedHandIdx.value === idx;
}

function isTileHighlighted(tileId: number, idx: number): boolean {
  if (roomStore.lastMoPaiTile === tileId && idx === rel.value.bottom.holds.length - 1) {
    return true;
  }
  if (roomStore.huanPaiReceived.includes(tileId) && roomStore.phase === 2) {
    return true;
  }
  return false;
}

function isMoGapIndex(idx: number): boolean {
  return rel.value.bottom.holds.length % 3 === 2 && idx === rel.value.bottom.holds.length - 1;
}

function applySuggestedHuan() {
  const holds = rel.value.bottom.holds;
  const indices: number[] = [];
  const used = new Set<number>();
  for (const sug of roomStore.huanPaiSuggested) {
    const idx = holds.findIndex((t, i) => t === sug && !used.has(i));
    if (idx >= 0) {
      used.add(idx);
      indices.push(idx);
    }
  }
  huanSelectedIndices.value = indices;
}

async function onMyTileClick(tileId: number, idx: number) {
  if (roomStore.isReplay) return;
  audioManager.playSfx('select.mp3');

  // 1. 换三张阶段：选 3 张同花色牌
  if (isHuanPaiSelecting.value) {
    const pos = huanSelectedIndices.value.indexOf(idx);
    if (pos >= 0) {
      huanSelectedIndices.value.splice(pos, 1);
      return;
    }
    const suit = tileIdToSuit(tileId);
    if (huanSelectedIndices.value.length > 0) {
      const firstTile = rel.value.bottom.holds[huanSelectedIndices.value[0]];
      if (tileIdToSuit(firstTile) !== suit) {
        huanSelectedIndices.value = [idx];
        return;
      }
    }
    if (huanSelectedIndices.value.length < 3) {
      huanSelectedIndices.value.push(idx);
    }
    return;
  }

  // 2. 行牌阶段：第一次点击选中抬起，再次点击打出
  if (!isMyTurnToDiscard.value) return;
  if (selectedHandIdx.value !== idx) {
    selectedHandIdx.value = idx;
    return;
  }
  selectedHandIdx.value = -1;
  try {
    await roomStore.chuPai(tileId);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function confirmHuanPai() {
  if (huanSelectedIndices.value.length !== 3) return;
  const holds = rel.value.bottom.holds;
  const tiles = huanSelectedIndices.value.map((i) => holds[i]) as [number, number, number];
  try {
    await roomStore.submitHuanPai(tiles);
    huanSelectedIndices.value = [];
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onPickQue(suit: 1 | 2 | 3) {
  audioManager.playClick();
  try {
    await roomStore.submitDingQue(suit);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onReady() {
  audioManager.playClick();
  try {
    await roomStore.sendReady();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onPeng() {
  audioManager.playClick();
  try {
    await roomStore.sendPeng();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onGang(tile: number) {
  audioManager.playClick();
  try {
    await roomStore.sendGang(tile);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onHu() {
  audioManager.playClick();
  try {
    await roomStore.sendHu();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onGuo() {
  audioManager.playClick();
  try {
    await roomStore.sendGuo();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onAddBot(fillAll: boolean) {
  audioManager.playClick();
  try {
    const added = await roomStore.addBot(fillAll);
    authStore.showToast(`已添加 ${added} 位 AI 机器人`);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onRemoveBot(removeAll: boolean) {
  audioManager.playClick();
  try {
    const removed = await roomStore.removeBot(removeAll);
    authStore.showToast(`已移除 ${removed} 位 AI 机器人`);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onDismiss() {
  audioManager.playClick();
  try {
    await roomStore.dismissRoom();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onLeave() {
  audioManager.playClick();
  try {
    await roomStore.leaveRoom();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

function copyRoomId() {
  audioManager.playClick();
  if (navigator.clipboard && roomStore.roomId) {
    navigator.clipboard.writeText(roomStore.roomId).catch(() => {});
  }
  authStore.showToast(`已复制房间号：${roomStore.roomId}`);
}
</script>

<style scoped>
.table-view {
  position: relative;
  width: 100%;
  height: 100%;
  background: url('/assets/textures/images/mahjong_table.jpg') center / cover no-repeat;
  overflow: hidden;
  user-select: none;
}

.table-hud {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 44px;
  padding: 0 18px;
  background: rgba(5, 22, 16, 0.82);
  border-bottom: 1px solid rgba(251, 191, 36, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 20;
  font-size: 13px;
}

.hud-left,
.hud-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hud-room {
  color: #fde047;
  cursor: pointer;
}

.hud-tag {
  background: #b45309;
  color: #fef3c7;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 12px;
}

.hud-round {
  color: #fef3c7;
  font-weight: 700;
}

.hud-rules {
  color: #cbd5e1;
  font-size: 12px;
}

.ip-warn {
  background: rgba(220, 38, 38, 0.85);
  color: #fff;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 700;
}

.hud-btn {
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid rgba(251, 191, 36, 0.45);
  background: rgba(15, 40, 32, 0.85);
  color: #fef3c7;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

/* 对家区域 */
.zone-top {
  position: absolute;
  top: 52px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 16px;
  z-index: 10;
}

.top-cards {
  display: flex;
  align-items: center;
  gap: 10px;
}

.top-hand {
  display: flex;
  gap: 1px;
}

.melds-row {
  display: flex;
  gap: 8px;
}

.meld-pack {
  display: flex;
  gap: 1px;
}

/* 上家与下家 */
.zone-left {
  position: absolute;
  left: 16px;
  top: 130px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  z-index: 10;
}

.zone-right {
  position: absolute;
  right: 16px;
  top: 130px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  z-index: 10;
}

.side-hand-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 12px;
}

.side-overlap {
  margin-top: -22px;
}

.side-overlap:first-child {
  margin-top: 0;
}

.side-melds {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.meld-chip {
  background: rgba(15, 23, 42, 0.8);
  border: 1px solid rgba(251, 191, 36, 0.45);
  color: #fef3c7;
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 6px;
}

.meld-chip.gang {
  border-color: #38bdf8;
  color: #bae6fd;
}

/* 中央弃牌区 + 罗盘 */
.center-arena {
  position: absolute;
  top: 118px;
  bottom: 158px;
  left: 195px;
  right: 195px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.river {
  display: flex;
  gap: 2px;
}

/* 对家弃牌河：右→左排列，靠近罗盘的一行在下方，满行向上外扩 */
.river-top {
  width: 324px;
  height: 106px;
  flex-direction: row-reverse;
  flex-wrap: wrap-reverse;
  justify-content: flex-start;
  align-content: flex-start;
}

/* 己方弃牌河：左→右排列，靠近罗盘的一行在上方，满行向下外扩 */
.river-bottom {
  width: 342px;
  height: 112px;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-content: flex-start;
}

.arena-middle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

/* 上家（左侧）弃牌河：上→下竖排成列，靠近罗盘的一列在右侧，满列向左外扩 */
.river-left {
  width: 340px;
  height: 196px;
  flex-direction: column;
  flex-wrap: wrap-reverse;
  justify-content: flex-start;
  align-content: flex-start;
}

/* 下家（右侧）弃牌河：下→上竖排成列，靠近罗盘的一列在左侧，满列向右外扩 */
.river-right {
  width: 340px;
  height: 196px;
  flex-direction: column-reverse;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-content: flex-start;
}

.compass-box {
  position: relative;
  width: 124px;
  height: 124px;
  flex-shrink: 0;
  border-radius: 18px;
  background: rgba(4, 24, 18, 0.86);
  border: 2px solid rgba(251, 191, 36, 0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 6px;
  box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.65);
}

.compass-mid {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.compass-arrow {
  color: rgba(255, 255, 255, 0.22);
  font-size: 16px;
  transition: color 0.15s;
}

.compass-arrow.lit {
  color: #fde047;
  text-shadow: 0 0 10px #fbbf24;
}

.compass-core {
  text-align: center;
}

.remain-num {
  font-size: 24px;
  font-weight: 900;
  color: #fde047;
  line-height: 1;
}

.remain-lbl {
  font-size: 10px;
  color: #cbd5e1;
}

.turn-sec {
  font-size: 12px;
  font-weight: 800;
  color: #4ade80;
  margin-top: 2px;
}

.last-discard-pop {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: rgba(15, 23, 42, 0.88);
  padding: 5px 7px;
  border-radius: 10px;
  border: 1px solid #fde047;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55);
  pointer-events: none;
  z-index: 25;
}

.last-discard-pop.pop-top {
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}

.last-discard-pop.pop-bottom {
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}

.last-discard-pop.pop-left {
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
}

.last-discard-pop.pop-right {
  left: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
}

.last-discard-who {
  font-size: 10px;
  color: #fde68a;
  max-width: 56px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 己方底部区 */
.zone-bottom {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 14px;
  display: flex;
  align-items: flex-end;
  gap: 16px;
  z-index: 15;
}

.my-area {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 14px;
}

.my-melds {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.my-hand {
  display: flex;
  align-items: flex-end;
  gap: 2px;
}

.mo-gap {
  margin-left: 14px;
}

.turn-hint {
  position: absolute;
  bottom: 124px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(217, 119, 6, 0.9);
  color: #fef3c7;
  font-size: 13px;
  font-weight: 700;
  padding: 4px 16px;
  border-radius: 14px;
  pointer-events: none;
}

/* 未开局与阶段提示覆盖层 */
.idle-overlay,
.phase-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 28;
}

.idle-panel,
.phase-card {
  background: rgba(8, 28, 22, 0.92);
  border: 2px solid #fbbf24;
  border-radius: 16px;
  padding: 18px 26px;
  text-align: center;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6);
  min-width: 380px;
}

.idle-title,
.phase-title {
  color: #fef3c7;
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 14px;
}

.idle-btns,
.phase-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.btn-ready {
  padding: 10px 30px !important;
  font-size: 16px !important;
}

.already-ready {
  color: #4ade80;
  font-weight: 700;
  font-size: 15px;
}

.bot-bar {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px dashed rgba(255, 255, 255, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.bot-bar-lbl {
  font-size: 12px;
  color: #94a3b8;
}

.btn-bot {
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid rgba(56, 189, 248, 0.5);
  background: rgba(2, 132, 199, 0.35);
  color: #e0f2fe;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.btn-bot-all {
  background: rgba(22, 163, 74, 0.45);
  border-color: #4ade80;
}

.btn-bot-rm {
  background: rgba(217, 119, 6, 0.4);
  border-color: #fbbf24;
}

.btn-bot-exit {
  background: rgba(185, 28, 28, 0.45);
  border-color: #f87171;
}

.que-btns {
  display: flex;
  justify-content: center;
  gap: 14px;
}

.que-pick {
  padding: 12px 22px;
  border-radius: 12px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  color: #fff;
  font-size: 17px;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.que-pick.suggested {
  border-color: #fde047;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.75);
}

.que-pick small {
  font-size: 11px;
  color: #fef08a;
}

.q-dot {
  background: linear-gradient(180deg, #3b82f6, #1d4ed8);
}
.q-bamboo {
  background: linear-gradient(180deg, #22c55e, #15803d);
}
.q-char {
  background: linear-gradient(180deg, #ef4444, #b91c1c);
}

/* 碰/杠/胡/过 操作栏 */
.action-bar {
  position: absolute;
  right: 120px;
  bottom: 146px;
  z-index: 30;
  display: flex;
  gap: 14px;
}

.op-btn {
  min-width: 78px;
  height: 78px;
  border-radius: 50%;
  border: 3px solid #fef08a;
  color: #fff;
  font-size: 28px;
  font-weight: 900;
  cursor: pointer;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: transform 0.12s;
}

.op-btn:hover {
  transform: scale(1.08);
}

.op-btn small {
  font-size: 11px;
}

.op-hu {
  background: radial-gradient(circle, #ef4444, #991b1b);
}
.op-gang {
  background: radial-gradient(circle, #f59e0b, #b45309);
}
.op-peng {
  background: radial-gradient(circle, #22c55e, #15803d);
}
.op-guo {
  background: radial-gradient(circle, #64748b, #334155);
  border-color: #cbd5e1;
  font-size: 22px;
}

.efx-banner {
  position: absolute;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 38;
  background: linear-gradient(90deg, transparent, rgba(180, 83, 9, 0.94), transparent);
  padding: 12px 60px;
  color: #fef08a;
  font-size: 32px;
  font-weight: 900;
  letter-spacing: 3px;
  text-shadow: 0 3px 10px rgba(0, 0, 0, 0.8);
  pointer-events: none;
}
</style>
