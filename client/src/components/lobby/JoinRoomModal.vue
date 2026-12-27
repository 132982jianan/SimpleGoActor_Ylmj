<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box join-modal">
      <div class="modal-header">
        <h3>加入私人房间</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="join-body">
        <div class="digit-slots">
          <div v-for="idx in 6" :key="idx" class="digit-slot" :class="{ filled: digits.length >= idx }">
            {{ digits[idx - 1] ?? '' }}
          </div>
        </div>

        <div class="keypad">
          <button v-for="n in [1, 2, 3, 4, 5, 6, 7, 8, 9]" :key="n" class="key-btn" @click="appendDigit(String(n))">
            {{ n }}
          </button>
          <button class="key-btn key-action" @click="clearDigits">重输</button>
          <button class="key-btn" @click="appendDigit('0')">0</button>
          <button class="key-btn key-action" @click="deleteDigit">退格</button>
        </div>

        <div v-if="joining" class="joining-tip">正在加入房间 {{ digits }}...</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useRoomStore } from '../../stores/roomStore';

const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const roomStore = useRoomStore();

const digits = ref('');
const joining = ref(false);

async function appendDigit(d: string) {
  if (joining.value || digits.value.length >= 6) return;
  audioManager.playClick();
  digits.value += d;
  if (digits.value.length === 6) {
    await tryJoin();
  }
}

function deleteDigit() {
  if (joining.value || !digits.value.length) return;
  audioManager.playClick();
  digits.value = digits.value.slice(0, -1);
}

function clearDigits() {
  if (joining.value) return;
  audioManager.playClick();
  digits.value = '';
}

async function tryJoin() {
  joining.value = true;
  try {
    await roomStore.enterRoom(digits.value);
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
    digits.value = '';
  } finally {
    joining.value = false;
  }
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key >= '0' && e.key <= '9') {
    void appendDigit(e.key);
  } else if (e.key === 'Backspace') {
    deleteDigit();
  } else if (e.key === 'Escape') {
    emit('close');
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown));
onUnmounted(() => window.removeEventListener('keydown', onKeyDown));
</script>

<style scoped>
.join-modal {
  width: 420px;
}

.join-body {
  padding: 20px 24px 24px;
}

.digit-slots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 18px;
}

.digit-slot {
  width: 48px;
  height: 54px;
  border-radius: 10px;
  border: 2px solid rgba(251, 191, 36, 0.35);
  background: rgba(15, 23, 42, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 800;
  color: #fde047;
}

.digit-slot.filled {
  border-color: #fbbf24;
  background: rgba(245, 158, 11, 0.16);
}

.keypad {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.key-btn {
  height: 52px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.06));
  color: #f8fafc;
  font-size: 22px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.1s, background 0.15s;
}

.key-btn:hover {
  background: rgba(251, 191, 36, 0.25);
}

.key-btn:active {
  transform: scale(0.96);
}

.key-action {
  font-size: 15px;
  color: #fcd34d;
}

.joining-tip {
  text-align: center;
  margin-top: 12px;
  color: #fde68a;
  font-size: 13px;
}
</style>
