<template>
  <div class="seat-panel" :class="[`pos-${position}`, { 'is-turn': isTurn, 'is-empty': seat.playerId === 0 }]">
    <div v-if="bubble" class="chat-bubble" :class="[`bubble-${position}`, { 'is-emoji': bubble.kind === 'emoji' }]">
      {{ bubble.text }}
    </div>

    <template v-if="seat.playerId === 0">
      <div class="empty-avatar">空位</div>
      <div class="empty-label">等待入座</div>
    </template>

    <template v-else>
      <div class="avatar-box">
        <div class="avatar-circle" :class="{ offline: !seat.online && !seat.isBot }">
          <span class="avatar-letter">{{ seat.isBot ? '🤖' : (seat.nickname.slice(0, 1) || '雀') }}</span>
        </div>
        <span v-if="isBanker" class="banker-badge">庄</span>
        <span v-if="queText" class="que-badge" :class="`que-${seat.dingQueSuit}`">{{ queText }}</span>
        <span v-else-if="seat.dingQueSuit === -1" class="que-badge que-wait">已选</span>
        <span v-if="!seat.online && !seat.isBot" class="offline-badge">离线</span>
      </div>

      <div class="seat-meta">
        <div class="seat-name" :title="seat.nickname">
          {{ seat.nickname }}
          <span v-if="seat.isBot" class="bot-pill">AI</span>
        </div>
        <div class="seat-score" :class="seat.score >= 0 ? 'pos' : 'neg'">
          {{ seat.score >= 0 ? `+${seat.score}` : seat.score }}
        </div>
        <div v-if="showReady && seat.ready" class="ready-tag">已准备</div>
        <div v-if="seat.hued" class="hu-tag">
          {{ seat.huTiles.length > 1 ? `已胡×${seat.huTiles.length}` : '已胡' }}
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { suitToName } from '../../config/lubanLoader';
import type { ChatBubbleItem, SeatRuntime } from '../../stores/roomStore';

const props = defineProps<{
  seat: SeatRuntime;
  position: 'bottom' | 'right' | 'top' | 'left';
  isBanker: boolean;
  isTurn: boolean;
  showReady: boolean;
  bubble?: ChatBubbleItem;
}>();

const queText = computed(() => {
  if (props.seat.dingQueSuit >= 1 && props.seat.dingQueSuit <= 3) {
    return `缺${suitToName(props.seat.dingQueSuit)}`;
  }
  return '';
});
</script>

<style scoped>
.seat-panel {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(8, 28, 22, 0.84);
  border: 2px solid rgba(251, 191, 36, 0.32);
  border-radius: 12px;
  padding: 6px 10px;
  min-width: 146px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.seat-panel.is-turn {
  border-color: #fde047;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.65);
}

.seat-panel.is-empty {
  opacity: 0.65;
  border-style: dashed;
}

.empty-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #94a3b8;
}

.empty-label {
  font-size: 12px;
  color: #94a3b8;
}

.avatar-box {
  position: relative;
  width: 46px;
  height: 46px;
  flex-shrink: 0;
}

.avatar-circle {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f59e0b, #b45309);
  border: 2px solid #fef3c7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
  color: #fff;
}

.avatar-circle.offline {
  filter: grayscale(1) brightness(0.6);
}

.banker-badge {
  position: absolute;
  top: -5px;
  left: -5px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #dc2626;
  border: 1px solid #fef08a;
  color: #fef08a;
  font-size: 11px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.que-badge {
  position: absolute;
  bottom: -4px;
  right: -6px;
  padding: 1px 5px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 800;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.que-1 {
  background: #2563eb;
}
.que-2 {
  background: #16a34a;
}
.que-3 {
  background: #dc2626;
}
.que-wait {
  background: #64748b;
}

.offline-badge {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  color: #f87171;
  border-radius: 50%;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.seat-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.seat-name {
  font-size: 13px;
  font-weight: 700;
  color: #f8fafc;
  max-width: 96px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bot-pill {
  font-size: 10px;
  background: #0284c7;
  color: #e0f2fe;
  padding: 0 4px;
  border-radius: 4px;
  margin-left: 3px;
}

.seat-score {
  font-size: 14px;
  font-weight: 800;
}

.pos {
  color: #fde047;
}

.neg {
  color: #f87171;
}

.ready-tag {
  font-size: 11px;
  color: #4ade80;
  font-weight: 700;
}

.hu-tag {
  font-size: 11px;
  color: #fbbf24;
  font-weight: 800;
}

.chat-bubble {
  position: absolute;
  z-index: 30;
  background: #fef9c3;
  color: #1e293b;
  padding: 6px 10px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  max-width: 190px;
  white-space: pre-wrap;
  word-break: break-all;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  border: 1px solid #f59e0b;
}

.chat-bubble.is-emoji {
  font-size: 28px;
  padding: 4px 10px;
}

.bubble-bottom {
  bottom: calc(100% + 8px);
  left: 0;
}
.bubble-top {
  top: calc(100% + 8px);
  left: 0;
}
.bubble-left {
  left: calc(100% + 8px);
  top: 0;
}
.bubble-right {
  right: calc(100% + 8px);
  top: 0;
}
</style>
