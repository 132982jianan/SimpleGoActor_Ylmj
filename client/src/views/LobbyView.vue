<template>
  <div class="lobby-view">
    <div class="lobby-bg" />

    <!-- 顶部栏 -->
    <header class="top-bar">
      <div class="player-card">
        <div class="p-avatar">{{ (authStore.brief?.nickname || '雀').slice(0, 1) }}</div>
        <div class="p-info">
          <div class="p-name">{{ authStore.brief?.nickname }}</div>
          <div class="p-id">ID: {{ authStore.brief?.playerId }} · 节点 game-{{ authStore.gameNodeId }}</div>
        </div>
      </div>

      <div class="currency-group">
        <div class="currency-pill">
          <span class="c-icon">🪙</span>
          <span class="c-val">{{ authStore.brief?.coins ?? 0 }}</span>
        </div>
        <div class="currency-pill gem-pill" title="点击查看房卡获取提示" @click="showGemsTip">
          <span class="c-icon">💎</span>
          <span class="c-val">{{ authStore.brief?.gems ?? 0 }}</span>
          <span class="c-plus">+</span>
        </div>
      </div>

      <div class="top-actions">
        <button class="icon-btn" @click="openModal('history')">📜 战绩</button>
        <button class="icon-btn" @click="openModal('help')">📖 玩法</button>
        <button class="icon-btn" @click="openModal('settings')">⚙ 设置</button>
      </div>
    </header>

    <!-- 跑马灯公告 -->
    <div class="marquee-bar">
      <span class="m-icon">📢</span>
      <div class="m-track">
        <div class="m-text">{{ authStore.marqueeText }}</div>
      </div>
    </div>

    <!-- 大厅主舞台 -->
    <main class="lobby-stage">
      <div class="mascot-col">
        <img src="/assets/textures/bk/nv.png" alt="迎宾" class="mascot-img" />
      </div>

      <div class="action-col">
        <div class="title-block">
          <img src="/assets/textures/bk/LOGO.png" alt="幼麟四川麻将" class="hall-logo" />
          <p class="hall-tagline">原汁原味四川麻将 · 血战到底 &amp; 血流成河</p>
        </div>

        <div class="main-buttons">
          <button
            v-if="authStore.activeRoomId"
            class="big-entry-btn btn-return"
            @click="onReturnActiveRoom"
          >
            <span class="e-title">返回牌桌</span>
            <span class="e-sub">房号 {{ authStore.activeRoomId }} 对局中</span>
          </button>

          <button
            v-else
            class="big-entry-btn btn-create"
            @click="openModal('create')"
          >
            <span class="e-title">创建房间</span>
            <span class="e-sub">血战到底 / 血流成河 · 支持 AI 调试</span>
          </button>

          <button class="big-entry-btn btn-join" @click="openModal('join')">
            <span class="e-title">加入房间</span>
            <span class="e-sub">输入 6 位房间号与好友同桌</span>
          </button>
        </div>

        <div class="quick-links">
          <button class="sub-card" @click="openModal('history')">
            <span>🎬 战绩与回放</span>
            <small>查看最近 20 场战绩与逐手回放</small>
          </button>
          <button class="sub-card" @click="openModal('help')">
            <span>🀄 番型速查</span>
            <small>清一色 / 七对 / 龙七对 / 刮风下雨</small>
          </button>
        </div>
      </div>
    </main>

    <!-- 弹窗组件 -->
    <CreateRoomModal v-if="activeModal === 'create'" @close="activeModal = ''" />
    <JoinRoomModal v-if="activeModal === 'join'" @close="activeModal = ''" />
    <HistoryModal v-if="activeModal === 'history'" @close="activeModal = ''" />
    <SettingsModal v-if="activeModal === 'settings'" @close="activeModal = ''" />
    <HelpModal v-if="activeModal === 'help'" @close="activeModal = ''" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from '../stores/authStore';
import { useRoomStore } from '../stores/roomStore';
import CreateRoomModal from '../components/lobby/CreateRoomModal.vue';
import JoinRoomModal from '../components/lobby/JoinRoomModal.vue';
import HistoryModal from '../components/lobby/HistoryModal.vue';
import SettingsModal from '../components/lobby/SettingsModal.vue';
import HelpModal from '../components/lobby/HelpModal.vue';

const authStore = useAuthStore();
const roomStore = useRoomStore();
const activeModal = ref<'' | 'create' | 'join' | 'history' | 'settings' | 'help'>('');

function openModal(name: 'create' | 'join' | 'history' | 'settings' | 'help') {
  audioManager.playClick();
  activeModal.value = name;
}

function showGemsTip() {
  audioManager.playClick();
  authStore.showToast('房卡可在 Insight 运维后台（http://127.0.0.1:30500）玩家管理页面实时充值发放！', 3800);
}

async function onReturnActiveRoom() {
  audioManager.playClick();
  if (!authStore.activeRoomId) return;
  try {
    await roomStore.reconnectRoom(authStore.activeRoomId);
  } catch (err) {
    authStore.showToast((err as Error).message);
    await authStore.refreshPlayerStatus();
  }
}

onMounted(() => {
  void authStore.refreshPlayerStatus();
});
</script>

<style scoped>
.lobby-view {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.lobby-bg {
  position: absolute;
  inset: 0;
  background: url('/assets/textures/bk/bg1.png') center / cover no-repeat;
  filter: brightness(0.88);
}

.top-bar {
  position: relative;
  z-index: 3;
  height: 76px;
  padding: 0 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(180deg, rgba(6, 24, 19, 0.92), rgba(6, 24, 19, 0.55));
  border-bottom: 1px solid rgba(251, 191, 36, 0.35);
}

.player-card {
  display: flex;
  align-items: center;
  gap: 12px;
}

.p-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f59e0b, #b45309);
  border: 2px solid #fef08a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 800;
  color: #fff;
}

.p-name {
  font-size: 16px;
  font-weight: 800;
  color: #fef3c7;
}

.p-id {
  font-size: 12px;
  color: #cbd5e1;
}

.currency-group {
  display: flex;
  gap: 14px;
}

.currency-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 20px;
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid rgba(251, 191, 36, 0.45);
  font-size: 15px;
  font-weight: 800;
  color: #fde047;
}

.gem-pill {
  cursor: pointer;
}

.c-plus {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #22c55e;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 900;
}

.top-actions {
  display: flex;
  gap: 10px;
}

.icon-btn {
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.4);
  background: rgba(15, 35, 28, 0.8);
  color: #fef3c7;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.icon-btn:hover {
  background: rgba(245, 158, 11, 0.3);
}

.marquee-bar {
  position: relative;
  z-index: 3;
  height: 32px;
  margin: 10px 40px 0;
  padding: 0 14px;
  border-radius: 16px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(251, 191, 36, 0.25);
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
}

.m-track {
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
}

.m-text {
  display: inline-block;
  font-size: 13px;
  color: #fef08a;
  animation: marquee 24s linear infinite;
  padding-left: 100%;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}

.lobby-stage {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 50px;
  gap: 44px;
}

.mascot-col {
  width: 340px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.mascot-img {
  max-height: 520px;
  object-fit: contain;
  filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.5));
}

.action-col {
  flex: 1;
  max-width: 680px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.title-block {
  text-align: left;
}

.hall-logo {
  height: 84px;
  object-fit: contain;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.5));
}

.hall-tagline {
  margin: 6px 0 0;
  font-size: 14px;
  color: #fde68a;
  letter-spacing: 1px;
}

.main-buttons {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

.big-entry-btn {
  height: 136px;
  border-radius: 18px;
  border: 2px solid rgba(254, 240, 138, 0.65);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  color: #fff;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.45);
  transition: transform 0.15s, filter 0.15s;
}

.big-entry-btn:hover {
  transform: translateY(-4px);
  filter: brightness(1.07);
}

.btn-create {
  background: linear-gradient(145deg, #f59e0b, #b45309);
}

.btn-return {
  background: linear-gradient(145deg, #ef4444, #991b1b);
}

.btn-join {
  background: linear-gradient(145deg, #10b981, #047857);
}

.e-title {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: 2px;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.e-sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
}

.quick-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.sub-card {
  padding: 14px 18px;
  border-radius: 12px;
  border: 1px solid rgba(251, 191, 36, 0.32);
  background: rgba(10, 30, 24, 0.78);
  color: #fef3c7;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 700;
}

.sub-card small {
  font-size: 12px;
  font-weight: 400;
  color: #94a3b8;
}

.sub-card:hover {
  border-color: #fbbf24;
  background: rgba(20, 48, 38, 0.9);
}
</style>
