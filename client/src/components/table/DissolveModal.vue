<template>
  <div class="modal-mask">
    <div class="modal-box dissolve-modal">
      <div class="modal-header">
        <h3>申请解散房间</h3>
      </div>

      <div class="dissolve-body">
        <p class="initiator-line">
          玩家 <strong>{{ initiatorName }}</strong> 申请提前解散本房间（剩余
          <strong class="sec-val">{{ roomStore.dissolveNotice.remainSec }}s</strong> 后未表态将自动同意）
        </p>

        <div class="vote-list">
          <div v-for="(seat, idx) in roomStore.seats" :key="idx" class="vote-row">
            <span class="v-name">{{ seat.nickname || `座位${idx + 1}` }}</span>
            <span v-if="roomStore.dissolveNotice.states[idx]" class="v-status ok">✔ 已同意</span>
            <span v-else class="v-status wait">⏳ 等待表态</span>
          </div>
        </div>
      </div>

      <div class="dissolve-footer">
        <template v-if="!myVoted">
          <button class="btn-secondary" @click="vote(false)">拒绝解散</button>
          <button class="btn-danger" @click="vote(true)">同意解散</button>
        </template>
        <span v-else class="voted-tip">您已同意解散，正在等待其他玩家表态...</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useRoomStore } from '../../stores/roomStore';

const authStore = useAuthStore();
const roomStore = useRoomStore();

const initiatorName = computed(() => {
  const s = roomStore.seats[roomStore.dissolveNotice.initiatorSeat];
  return s?.nickname || `座位${roomStore.dissolveNotice.initiatorSeat + 1}`;
});

const myVoted = computed(() => !!roomStore.dissolveNotice.states[roomStore.mySeatIndex]);

async function vote(agree: boolean) {
  audioManager.playClick();
  try {
    await roomStore.voteDissolve(agree);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}
</script>

<style scoped>
.dissolve-modal {
  width: 440px;
}

.dissolve-body {
  padding: 18px 22px;
}

.initiator-line {
  margin: 0 0 14px;
  font-size: 14px;
  color: #f1f5f9;
  line-height: 1.5;
}

.sec-val {
  color: #fbbf24;
}

.vote-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.vote-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.55);
  font-size: 13px;
}

.v-status.ok {
  color: #4ade80;
  font-weight: 700;
}

.v-status.wait {
  color: #fbbf24;
}

.dissolve-footer {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 14px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.voted-tip {
  font-size: 13px;
  color: #94a3b8;
}
</style>
