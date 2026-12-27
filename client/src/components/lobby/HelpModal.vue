<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box help-modal">
      <div class="modal-header">
        <h3>四川麻将玩法与番型说明</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="help-body">
        <div class="help-section">
          <h4>一、核心玩法</h4>
          <ul>
            <li><strong>血战到底（xzdd）</strong>：总计 108 张万/条/筒，开局定缺一门（可选换三张）。一家胡牌后退出本局，其余玩家继续打至 3 家胡牌或牌墙摸空流局，流局查大叫、查花猪。</li>
            <li><strong>血流成河（xlch）</strong>：一家胡牌后不退出，继续摸牌（可继续自摸、点炮、杠牌），直至牌墙摸空结束本局。</li>
            <li><strong>刮风下雨</strong>：明杠（刮风）与暗杠（下雨）实时记账；杠上炮触发呼叫转移（转雨）。</li>
          </ul>
        </div>

        <div class="help-section">
          <h4>二、番型加番表（读取自 Luban 配置表）</h4>
          <div class="fan-grid">
            <div v-for="fan in fanTypes" :key="fan.fanId" class="fan-item">
              <div class="fan-head">
                <span class="fan-name">{{ fan.name }}</span>
                <span class="fan-val">+{{ fan.extraFan }} 番</span>
              </div>
              <div class="fan-desc">{{ fan.desc }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { lubanTables } from '../../config/lubanLoader';

const emit = defineEmits<{ (e: 'close'): void }>();
const fanTypes = lubanTables.TbFanTypeConfig.getDataList();
</script>

<style scoped>
.help-modal {
  width: 720px;
  max-height: 82%;
  display: flex;
  flex-direction: column;
}

.help-body {
  padding: 16px 20px;
  overflow-y: auto;
  flex: 1;
}

.help-section {
  margin-bottom: 16px;
}

.help-section h4 {
  margin: 0 0 8px;
  color: #fde047;
  font-size: 15px;
}

.help-section ul {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  color: #e2e8f0;
  line-height: 1.65;
}

.fan-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.fan-item {
  background: rgba(15, 23, 42, 0.55);
  border: 1px solid rgba(251, 191, 36, 0.2);
  border-radius: 8px;
  padding: 8px 10px;
}

.fan-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.fan-name {
  font-weight: 700;
  color: #fef3c7;
  font-size: 13px;
}

.fan-val {
  color: #4ade80;
  font-weight: 700;
  font-size: 12px;
}

.fan-desc {
  color: #94a3b8;
  font-size: 11px;
  line-height: 1.35;
}
</style>
