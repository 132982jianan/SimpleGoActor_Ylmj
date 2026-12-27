<template>
  <div class="modal-mask">
    <div class="modal-box final-modal">
      <div class="modal-header">
        <h3>大局总结算 · 房号 {{ roomStore.roomId }}</h3>
      </div>

      <div class="final-grid">
        <div
          v-for="stat in stats"
          :key="stat.seatIndex || 0"
          class="final-card"
          :class="{ winner: isBigWinner(stat) }"
        >
          <div v-if="isBigWinner(stat)" class="winner-crown">👑 大赢家</div>
          <div class="f-name">{{ stat.nickname || `座位${Number(stat.seatIndex) + 1}` }}</div>
          <div class="f-id">ID: {{ stat.playerId }}</div>

          <div class="f-stats">
            <div><span>自摸次数</span><strong>{{ stat.numZimo || 0 }}</strong></div>
            <div><span>接炮次数</span><strong>{{ stat.numJiePao || 0 }}</strong></div>
            <div><span>点炮次数</span><strong>{{ stat.numDianPao || 0 }}</strong></div>
            <div><span>暗杠次数</span><strong>{{ stat.numAnGang || 0 }}</strong></div>
            <div><span>明杠次数</span><strong>{{ stat.numMingGang || 0 }}</strong></div>
            <div><span>查大叫</span><strong>{{ stat.numChaJiao || 0 }}</strong></div>
          </div>

          <div class="f-total" :class="Number(stat.totalScore || 0) >= 0 ? 'pos' : 'neg'">
            {{ Number(stat.totalScore || 0) >= 0 ? `+${stat.totalScore}` : stat.totalScore }}
          </div>
        </div>
      </div>

      <div class="final-footer">
        <button class="btn-gold" @click="backToLobby">返回大厅</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { simplegoactor } from '../../proto/clientProto';
import { audioManager } from '../../net/audioManager';
import { useRoomStore } from '../../stores/roomStore';

const props = defineProps<{ stats: simplegoactor.client.IRoomFinalSeatStat[] }>();
const roomStore = useRoomStore();

const maxScore = computed(() => {
  let max = 0;
  for (const s of props.stats) {
    const sc = Number(s.totalScore || 0);
    if (sc > max) max = sc;
  }
  return max;
});

function isBigWinner(stat: simplegoactor.client.IRoomFinalSeatStat): boolean {
  return maxScore.value > 0 && Number(stat.totalScore || 0) === maxScore.value;
}

function backToLobby() {
  audioManager.playClick();
  roomStore.returnToLobby();
}
</script>

<style scoped>
.final-modal {
  width: 860px;
}

.final-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  padding: 20px;
}

.final-card {
  position: relative;
  background: rgba(15, 23, 42, 0.68);
  border: 2px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  padding: 18px 14px 14px;
  text-align: center;
}

.final-card.winner {
  border-color: #fbbf24;
  background: linear-gradient(180deg, rgba(180, 83, 9, 0.35), rgba(15, 23, 42, 0.8));
}

.winner-crown {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: #f59e0b;
  color: #1e1b4b;
  font-size: 11px;
  font-weight: 800;
  padding: 2px 10px;
  border-radius: 10px;
  white-space: nowrap;
}

.f-name {
  font-size: 16px;
  font-weight: 800;
  color: #fef3c7;
}

.f-id {
  font-size: 11px;
  color: #94a3b8;
  margin-bottom: 12px;
}

.f-stats {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: #cbd5e1;
  margin-bottom: 14px;
}

.f-stats > div {
  display: flex;
  justify-content: space-between;
}

.f-total {
  font-size: 26px;
  font-weight: 900;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.pos {
  color: #4ade80;
}

.neg {
  color: #f87171;
}

.final-footer {
  display: flex;
  justify-content: center;
  padding: 14px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
