<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box create-modal">
      <div class="modal-header">
        <h3>创建私人房间</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="create-body">
        <!-- 左侧玩法切换 -->
        <div class="mode-tabs">
          <button
            v-for="rule in rules"
            :key="rule.id"
            class="mode-tab"
            :class="{ active: selectedGameType === rule.gameType }"
            @click="selectGameType(rule.gameType)"
          >
            <span class="mode-name">{{ rule.name }}</span>
            <span class="mode-desc">{{ rule.desc }}</span>
          </button>
        </div>

        <!-- 右侧选项 -->
        <div v-if="activeRule" class="rule-panel">
          <div class="rule-row">
            <span class="rule-label">局数 / 房卡</span>
            <div class="opt-group">
              <label
                v-for="(cnt, idx) in activeRule.gameCounts"
                :key="cnt"
                class="radio-chip"
                :class="{ checked: form.maxGamesIndex === idx }"
                @click="form.maxGamesIndex = idx"
              >
                {{ cnt }} 局（消耗 {{ activeRule.gemCosts[idx] ?? 2 }} 房卡）
              </label>
            </div>
          </div>

          <div class="rule-row">
            <span class="rule-label">底分</span>
            <div class="opt-group">
              <label
                v-for="(score, idx) in activeRule.baseScores"
                :key="score"
                class="radio-chip"
                :class="{ checked: form.baseScoreIndex === idx }"
                @click="form.baseScoreIndex = idx"
              >
                {{ score }} 分
              </label>
            </div>
          </div>

          <div class="rule-row">
            <span class="rule-label">封顶番数</span>
            <div class="opt-group">
              <label
                v-for="(fan, idx) in activeRule.maxFans"
                :key="fan"
                class="radio-chip"
                :class="{ checked: form.maxFanIndex === idx }"
                @click="form.maxFanIndex = idx"
              >
                {{ fan }} 番（{{ Math.pow(2, fan) }}倍）
              </label>
            </div>
          </div>

          <div class="rule-row">
            <span class="rule-label">自摸规则</span>
            <div class="opt-group">
              <label class="radio-chip" :class="{ checked: form.zimoRule === 0 }" @click="form.zimoRule = 0">自摸加底</label>
              <label class="radio-chip" :class="{ checked: form.zimoRule === 1 }" @click="form.zimoRule = 1">自摸加番</label>
              <label class="radio-chip" :class="{ checked: form.zimoRule === 2 }" @click="form.zimoRule = 2">自摸不加</label>
            </div>
          </div>

          <div class="rule-row">
            <span class="rule-label">点杠花</span>
            <div class="opt-group">
              <label class="radio-chip" :class="{ checked: form.dianGangHuaRule === 0 }" @click="form.dianGangHuaRule = 0">当点炮</label>
              <label class="radio-chip" :class="{ checked: form.dianGangHuaRule === 1 }" @click="form.dianGangHuaRule = 1">当自摸</label>
            </div>
          </div>

          <div class="rule-row">
            <span class="rule-label">特色玩法</span>
            <div class="opt-group">
              <label class="check-chip" :class="{ checked: form.huanSanZhang }" @click="form.huanSanZhang = !form.huanSanZhang">
                {{ form.huanSanZhang ? '☑' : '☐' }} 换三张
              </label>
              <label class="check-chip" :class="{ checked: form.jiangDui }" @click="form.jiangDui = !form.jiangDui">
                {{ form.jiangDui ? '☑' : '☐' }} 幺九将对
              </label>
              <label class="check-chip" :class="{ checked: form.menQing }" @click="form.menQing = !form.menQing">
                {{ form.menQing ? '☑' : '☐' }} 门清中张
              </label>
              <label class="check-chip" :class="{ checked: form.tianDiHu }" @click="form.tianDiHu = !form.tianDiHu">
                {{ form.tianDiHu ? '☑' : '☐' }} 天地胡
              </label>
            </div>
          </div>

          <p class="tip-line">
            说明：创房时预扣房卡，首局未开局前解散房间将全额退还；进入房间后可邀请好友或一键添加 AI 机器人开局调试。
          </p>
        </div>
      </div>

      <div class="modal-footer">
        <span class="gem-info">当前房卡：<strong>{{ authStore.brief?.gems ?? 0 }}</strong></span>
        <div class="footer-btns">
          <button class="btn-secondary" @click="emit('close')">取消</button>
          <button class="btn-gold" :disabled="submitting" @click="handleCreate">
            {{ submitting ? '创建中...' : '确认创建房间' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { lubanTables } from '../../config/lubanLoader';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useRoomStore } from '../../stores/roomStore';

const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const roomStore = useRoomStore();

const rules = lubanTables.TbRoomRuleConfig.getDataList();
const selectedGameType = ref<number>(rules[0]?.gameType ?? 1);
const submitting = ref(false);

const form = reactive({
  baseScoreIndex: 0,
  maxFanIndex: 1,
  maxGamesIndex: 0,
  zimoRule: 0,
  dianGangHuaRule: 0,
  huanSanZhang: rules[0]?.defaultHuanSanZhang ?? true,
  jiangDui: rules[0]?.defaultJiangDui ?? true,
  menQing: rules[0]?.defaultMenQing ?? true,
  tianDiHu: rules[0]?.defaultTianDiHu ?? true,
});

const activeRule = computed(() => rules.find((r) => r.gameType === selectedGameType.value) || rules[0]);

function selectGameType(gameType: number) {
  audioManager.playClick();
  selectedGameType.value = gameType;
  const target = rules.find((r) => r.gameType === gameType);
  if (target) {
    form.huanSanZhang = target.defaultHuanSanZhang;
    form.jiangDui = target.defaultJiangDui;
    form.menQing = target.defaultMenQing;
    form.tianDiHu = target.defaultTianDiHu;
  }
}

async function handleCreate() {
  audioManager.playClick();
  submitting.value = true;
  try {
    await roomStore.createRoom({
      gameType: selectedGameType.value,
      baseScoreIndex: form.baseScoreIndex,
      maxFanIndex: form.maxFanIndex,
      maxGamesIndex: form.maxGamesIndex,
      zimoRule: form.zimoRule,
      dianGangHuaRule: form.dianGangHuaRule,
      huanSanZhang: form.huanSanZhang,
      jiangDui: form.jiangDui,
      menQing: form.menQing,
      tianDiHu: form.tianDiHu,
    });
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.create-modal {
  width: 780px;
}

.create-body {
  display: flex;
  gap: 16px;
  padding: 18px 20px;
}

.mode-tabs {
  width: 175px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mode-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px 14px;
  border-radius: 10px;
  border: 2px solid rgba(251, 191, 36, 0.25);
  background: rgba(15, 35, 28, 0.75);
  color: #e2e8f0;
  cursor: pointer;
  text-align: left;
  transition: all 0.15s;
}

.mode-tab.active {
  border-color: #fbbf24;
  background: linear-gradient(135deg, rgba(217, 119, 6, 0.45), rgba(146, 64, 14, 0.6));
  color: #fef3c7;
}

.mode-name {
  font-size: 16px;
  font-weight: 700;
}

.mode-desc {
  font-size: 11px;
  color: #cbd5e1;
  margin-top: 4px;
  line-height: 1.35;
}

.rule-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rule-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.rule-label {
  width: 84px;
  flex-shrink: 0;
  color: #fde68a;
  font-weight: 600;
  font-size: 13px;
}

.opt-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.radio-chip,
.check-chip {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.06);
  color: #e2e8f0;
  font-size: 13px;
  cursor: pointer;
  user-select: none;
  transition: all 0.15s;
}

.radio-chip.checked,
.check-chip.checked {
  border-color: #fbbf24;
  background: rgba(245, 158, 11, 0.28);
  color: #fef08a;
  font-weight: 600;
}

.tip-line {
  margin: 4px 0 0;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.5;
}

.modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.gem-info {
  font-size: 14px;
  color: #fde68a;
}

.footer-btns {
  display: flex;
  gap: 10px;
}
</style>
