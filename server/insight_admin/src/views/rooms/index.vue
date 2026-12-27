<template>
  <el-tabs v-model="activeTab" type="border-card">
    <el-tab-pane label="全服在线房间监控" name="rooms">
      <div class="toolbar">
        <el-input v-model="roomFilter" placeholder="按 6 位房间号过滤" clearable style="width: 220px" @keyup.enter="loadRooms" />
        <el-button type="primary" :loading="loadingRooms" @click="loadRooms">刷新列表</el-button>
      </div>
      <el-table :data="rooms" v-loading="loadingRooms" stripe border>
        <el-table-column prop="roomId" label="房间号" width="110" />
        <el-table-column label="玩法" width="110">
          <template #default="{ row }">
            <el-tag :type="row.gameType === 2 ? 'warning' : 'success'" size="small">
              {{ row.gameType === 2 ? '血流成河' : '血战到底' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="承载节点" width="110">
          <template #default="{ row }">room{{ row.roomNodeId }}</template>
        </el-table-column>
        <el-table-column prop="creatorId" label="房主ID" width="110" />
        <el-table-column prop="roomUuid" label="Room UUID" min-width="190" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="openDetail(row.roomId)">查看牌桌</el-button>
            <el-button type="danger" link @click="confirmDissolve(row.roomId)">强制解散</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-tab-pane>

    <el-tab-pane label="历史小局战绩查询" name="records">
      <div class="toolbar">
        <el-input v-model="recRoomId" placeholder="房间号" clearable style="width: 160px" />
        <el-input v-model="recPlayerId" placeholder="玩家ID" clearable style="width: 160px" />
        <el-button type="primary" :loading="loadingRecords" @click="loadRecords">查询战绩</el-button>
      </div>
      <el-table :data="records" v-loading="loadingRecords" stripe border>
        <el-table-column prop="RoomID" label="房号" width="100" />
        <el-table-column prop="GameIndex" label="局次" width="80" />
        <el-table-column label="玩法" width="100">
          <template #default="{ row }">{{ row.GameType === 2 ? '血流成河' : '血战到底' }}</template>
        </el-table-column>
        <el-table-column label="四家得分" min-width="260">
          <template #default="{ row }">
            <span v-for="(s, idx) in (row.Result || [])" :key="idx" style="margin-right: 12px">
              {{ s.Nickname }}: <b>{{ s.Score >= 0 ? '+' + s.Score : s.Score }}</b>
            </span>
          </template>
        </el-table-column>
        <el-table-column label="动作帧数" width="100">
          <template #default="{ row }">{{ Math.floor((row.ActionRecords?.length || 0) / 3) }} 步</template>
        </el-table-column>
      </el-table>
    </el-tab-pane>
  </el-tabs>

  <el-dialog v-model="detailVisible" :title="`牌桌实时详情 - 房间 ${detail?.roomId}`" width="680px">
    <el-descriptions v-if="detail" :column="3" border size="small" style="margin-bottom: 14px">
      <el-descriptions-item label="承载节点">room{{ detail.roomNodeId }}</el-descriptions-item>
      <el-descriptions-item label="局数进度">{{ detail.numOfGames }} / {{ detail.maxGames }}</el-descriptions-item>
      <el-descriptions-item label="剩余牌墙">{{ detail.remainMjCount }} 张</el-descriptions-item>
    </el-descriptions>
    <el-table v-if="detail" :data="detail.seats" border size="small">
      <el-table-column prop="seatIndex" label="座位" width="70" />
      <el-table-column prop="playerId" label="玩家ID" width="100" />
      <el-table-column prop="nickname" label="昵称" />
      <el-table-column prop="score" label="累计分" width="90" />
      <el-table-column label="状态" width="120">
        <template #default="{ row }">
          <el-tag v-if="row.isBot" type="warning" size="small">AI 机器人</el-tag>
          <el-tag v-else-if="row.playerId > 0" :type="row.online ? 'success' : 'danger'" size="small">
            {{ row.online ? '在线' : '离线' }}
          </el-tag>
          <span v-else>空位</span>
        </template>
      </el-table-column>
    </el-table>
  </el-dialog>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { roomOpsApi, type ActiveRoomItem, type RoomDetailSnapshot } from '@/api/modules'

const activeTab = ref('rooms')
const roomFilter = ref('')
const loadingRooms = ref(false)
const rooms = ref<ActiveRoomItem[]>([])
const detailVisible = ref(false)
const detail = ref<RoomDetailSnapshot | null>(null)

const recRoomId = ref('')
const recPlayerId = ref('')
const loadingRecords = ref(false)
const records = ref<any[]>([])

async function loadRooms() {
  loadingRooms.value = true
  try {
    const res = await roomOpsApi.listRooms({ page: 1, pageSize: 50, roomId: roomFilter.value.trim() || undefined })
    rooms.value = res.items || []
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    loadingRooms.value = false
  }
}

async function openDetail(roomId: string) {
  try {
    detail.value = await roomOpsApi.getRoomDetail(roomId)
    detailVisible.value = true
  } catch (err) {
    ElMessage.error((err as Error).message)
  }
}

async function confirmDissolve(roomId: string) {
  try {
    const { value } = await ElMessageBox.prompt(`确认强制解散房间 ${roomId}？请输入原因：`, '管理员强解房间', {
      inputValue: '运维后台人工干预强解'
    })
    await roomOpsApi.forceDissolve(roomId, value || '管理员强制解散')
    ElMessage.success(`房间 ${roomId} 已强制解散`)
    await loadRooms()
  } catch (err) {
    if (err !== 'cancel' && err !== 'close') {
      ElMessage.error((err as Error).message || '强解房间失败')
    }
  }
}

async function loadRecords() {
  loadingRecords.value = true
  try {
    records.value = await roomOpsApi.listRecords({
      roomId: recRoomId.value.trim() || undefined,
      playerId: recPlayerId.value.trim() || undefined
    })
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    loadingRecords.value = false
  }
}

onMounted(() => {
  loadRooms()
  loadRecords()
})
</script>

<style scoped>
.toolbar { display: flex; gap: 8px; margin-bottom: 12px; }
</style>
