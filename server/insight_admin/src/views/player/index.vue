<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <span>麻将玩家查询与房卡发放（替代原 dealer_api）</span>
        <div class="search-bar">
          <el-input v-model="keyword" placeholder="玩家ID / 账号名 / 昵称（留空查最近50人）" clearable style="width: 300px" @keyup.enter="loadPlayers" />
          <el-button type="primary" :loading="loading" @click="loadPlayers">查询</el-button>
        </div>
      </div>
    </template>

    <el-table :data="players" v-loading="loading" stripe border>
      <el-table-column prop="playerId" label="玩家ID" width="110" />
      <el-table-column prop="nickname" label="昵称" min-width="130" />
      <el-table-column label="登录方式" width="110">
        <template #default="{ row }">
          <el-tag :type="row.loginType === 2 ? 'success' : 'info'" size="small">
            {{ row.loginType === 2 ? '微信(Wx)' : '账号(Debug)' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="loginName" label="账号 / OpenID" min-width="160" show-overflow-tooltip />
      <el-table-column prop="gems" label="房卡(Gems)" width="110" />
      <el-table-column prop="coins" label="金币(Coins)" width="110" />
      <el-table-column prop="currentRoomId" label="当前房号" width="110">
        <template #default="{ row }">{{ row.currentRoomId || '-' }}</template>
      </el-table-column>
      <el-table-column label="在线状态" width="120">
        <template #default="{ row }">
          <el-tag :type="row.online ? 'success' : 'info'" size="small">
            {{ row.online ? `在线(game${row.gameNodeId})` : '离线' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link @click="openCurrencyDialog(row)">房卡/金币调整</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" :title="`调整玩家余额 - ${selectedPlayer?.nickname} (ID:${selectedPlayer?.playerId})`" width="460px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="房卡变动">
          <el-input-number v-model="form.gemsDelta" :step="10" style="width: 220px" />
        </el-form-item>
        <el-form-item label="金币变动">
          <el-input-number v-model="form.coinsDelta" :step="1000" style="width: 220px" />
        </el-form-item>
        <el-form-item label="操作原因">
          <el-input v-model="form.reason" placeholder="例如：代理充值房卡" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="submitCurrency">确认发放</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { playerApi, type PlayerSummaryItem } from '@/api/modules'

const keyword = ref('')
const loading = ref(false)
const players = ref<PlayerSummaryItem[]>([])
const dialogVisible = ref(false)
const submitting = ref(false)
const selectedPlayer = ref<PlayerSummaryItem | null>(null)
const form = reactive({ gemsDelta: 20, coinsDelta: 0, reason: '代理充值房卡' })

async function loadPlayers() {
  loading.value = true
  try {
    players.value = await playerApi.search({ keyword: keyword.value.trim() || undefined })
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    loading.value = false
  }
}

function openCurrencyDialog(player: PlayerSummaryItem) {
  selectedPlayer.value = player
  form.gemsDelta = 20
  form.coinsDelta = 0
  form.reason = '代理充值房卡'
  dialogVisible.value = true
}

async function submitCurrency() {
  if (!selectedPlayer.value) return
  submitting.value = true
  try {
    const res = await playerApi.modifyCurrency({
      playerId: selectedPlayer.value.playerId,
      gemsDelta: form.gemsDelta,
      coinsDelta: form.coinsDelta,
      reason: form.reason
    })
    ElMessage.success(`操作成功：最新房卡 ${res.newGems}，金币 ${res.newCoins}${res.online ? '（已实时推送在线客户端）' : '（离线落库）'}`)
    dialogVisible.value = false
    await loadPlayers()
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    submitting.value = false
  }
}

onMounted(loadPlayers)
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
.search-bar { display: flex; gap: 8px; }
</style>
