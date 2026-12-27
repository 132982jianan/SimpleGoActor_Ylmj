<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box chat-modal">
      <div class="modal-header">
        <h3>房内聊天 / 快捷语 / 表情 / 语音</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="chat-tabs">
        <button class="tab-btn" :class="{ active: tab === 'quick' }" @click="tab = 'quick'">快捷短语</button>
        <button class="tab-btn" :class="{ active: tab === 'emoji' }" @click="tab = 'emoji'">表情包</button>
        <button class="tab-btn" :class="{ active: tab === 'log' }" @click="tab = 'log'">
          聊天记录 ({{ roomStore.chatLogs.length }})
        </button>
      </div>

      <div class="chat-body">
        <div v-if="tab === 'quick'" class="quick-list">
          <button
            v-for="item in quickChats"
            :key="item.id"
            class="quick-item"
            @click="onSendQuick(item.id)"
          >
            {{ item.id }}. {{ item.content }}
          </button>
        </div>

        <div v-else-if="tab === 'emoji'" class="emoji-grid">
          <button
            v-for="em in EMOJI_LIST"
            :key="em.id"
            class="emoji-btn"
            @click="onSendEmoji(em.id)"
          >
            <span class="emoji-ico">{{ em.icon }}</span>
            <span class="emoji-lbl">{{ em.label }}</span>
          </button>
        </div>

        <div v-else class="log-list">
          <div v-if="roomStore.chatLogs.length === 0" class="empty-log">暂无聊天消息</div>
          <div v-for="log in roomStore.chatLogs" :key="log.id" class="log-item">
            <span class="log-time">{{ log.timeText }}</span>
            <strong class="log-user">{{ log.nickname }}：</strong>
            <span class="log-content">{{ log.content }}</span>
          </div>
        </div>
      </div>

      <div class="chat-footer">
        <input
          v-model="inputText"
          class="chat-input"
          type="text"
          maxlength="80"
          placeholder="输入文字消息，按 Enter 发送..."
          @keyup.enter="onSendText"
        />
        <button class="btn-gold" @click="onSendText">发送</button>
        <button
          class="btn-voice"
          :class="{ recording }"
          @click="toggleVoiceRecord"
        >
          {{ recording ? `停止录音 (${recordSec}s)` : '🎤 语音' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue';
import { lubanTables } from '../../config/lubanLoader';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { EMOJI_LIST, useRoomStore } from '../../stores/roomStore';

const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const roomStore = useRoomStore();

const tab = ref<'quick' | 'emoji' | 'log'>('quick');
const inputText = ref('');
const quickChats = lubanTables.TbQuickChatConfig.getDataList();

const recording = ref(false);
const recordSec = ref(0);
let mediaRecorder: MediaRecorder | null = null;
let recordChunks: BlobPart[] = [];
let recordTimer = 0;
let recordStartMs = 0;

async function onSendText() {
  const txt = inputText.value.trim();
  if (!txt) return;
  audioManager.playClick();
  try {
    await roomStore.sendChat(txt);
    inputText.value = '';
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onSendQuick(chatId: number) {
  audioManager.playClick();
  try {
    await roomStore.sendQuickChat(chatId);
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onSendEmoji(emojiId: number) {
  audioManager.playClick();
  try {
    await roomStore.sendEmoji(emojiId);
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function toggleVoiceRecord() {
  if (recording.value) {
    stopVoiceRecord();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
    authStore.showToast('当前浏览器不支持录音（或未授予麦克风/安全上下文权限），请使用文字或快捷短语');
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm';
    mediaRecorder = new MediaRecorder(stream, { mimeType });
    recordChunks = [];
    recordStartMs = Date.now();
    recordSec.value = 0;
    recording.value = true;

    mediaRecorder.ondataavailable = (ev) => {
      if (ev.data.size > 0) recordChunks.push(ev.data);
    };
    mediaRecorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      const durationMs = Math.max(500, Date.now() - recordStartMs);
      const blob = new Blob(recordChunks, { type: mimeType });
      const buf = new Uint8Array(await blob.arrayBuffer());
      if (buf.length > 0) {
        try {
          await roomStore.sendVoice(mimeType, buf, durationMs);
          emit('close');
        } catch (err) {
          authStore.showToast((err as Error).message);
        }
      }
    };
    mediaRecorder.start();
    const maxSec = lubanTables.TbGlobalConfig.voiceMaxDurationSec || 15;
    recordTimer = window.setInterval(() => {
      recordSec.value++;
      if (recordSec.value >= maxSec) {
        stopVoiceRecord();
      }
    }, 1000);
  } catch {
    authStore.showToast('麦克风权限获取失败，已回退为文字/快捷语聊天');
    recording.value = false;
  }
}

function stopVoiceRecord() {
  if (recordTimer) {
    window.clearInterval(recordTimer);
    recordTimer = 0;
  }
  recording.value = false;
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
  }
  mediaRecorder = null;
}

onUnmounted(() => {
  if (recording.value) {
    stopVoiceRecord();
  }
});
</script>

<style scoped>
.chat-modal {
  width: 560px;
}

.chat-tabs {
  display: flex;
  gap: 8px;
  padding: 10px 18px 0;
}

.tab-btn {
  padding: 6px 14px;
  border-radius: 8px 8px 0 0;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-bottom: none;
  background: rgba(255, 255, 255, 0.05);
  color: #cbd5e1;
  font-size: 13px;
  cursor: pointer;
}

.tab-btn.active {
  background: rgba(245, 158, 11, 0.28);
  border-color: #fbbf24;
  color: #fef08a;
  font-weight: 700;
}

.chat-body {
  height: 270px;
  overflow-y: auto;
  padding: 12px 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.quick-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quick-item {
  text-align: left;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.06);
  color: #f1f5f9;
  font-size: 13px;
  cursor: pointer;
}

.quick-item:hover {
  background: rgba(251, 191, 36, 0.22);
  border-color: #fbbf24;
}

.emoji-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.emoji-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 6px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.06);
  cursor: pointer;
  color: #e2e8f0;
}

.emoji-btn:hover {
  background: rgba(251, 191, 36, 0.22);
}

.emoji-ico {
  font-size: 28px;
}

.emoji-lbl {
  font-size: 11px;
  margin-top: 2px;
}

.log-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
}

.empty-log {
  text-align: center;
  color: #94a3b8;
  padding: 40px 0;
}

.log-time {
  color: #94a3b8;
  margin-right: 6px;
  font-size: 11px;
}

.log-user {
  color: #fde68a;
}

.chat-footer {
  display: flex;
  gap: 8px;
  padding: 12px 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.chat-input {
  flex: 1;
  background: rgba(15, 23, 42, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 8px 12px;
  color: #fff;
  font-size: 13px;
  outline: none;
}

.btn-voice {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(56, 189, 248, 0.5);
  background: rgba(14, 116, 144, 0.45);
  color: #e0f2fe;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-voice.recording {
  background: #dc2626;
  border-color: #fca5a5;
}
</style>
