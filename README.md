# SimpleGoActor · 幼麟四川麻将（血战到底 / 血流成河）

<p align="center">
  <strong>基于 Go 1.27.5 无锁 MPSC 组合式 Actor 框架 &amp; Vue 3 + TypeScript + Pinia 构建的分布式四川麻将全栈项目</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Go-1.27.5-00ADD8?logo=go&logoColor=white" alt="Go 1.27.5" />
  <img src="https://img.shields.io/badge/Vue-3%20%2B%20Vite%20%2B%20TS-4FC08D?logo=vuedotjs&logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/RPC-gRPC%20%2B%20Protobuf-244C5A?logo=grpc&logoColor=white" alt="gRPC" />
  <img src="https://img.shields.io/badge/Discovery-etcd%20v3.5-419EDA?logo=etcd&logoColor=white" alt="etcd" />
  <img src="https://img.shields.io/badge/Database-MongoDB%205.0%20(Zero%20Redis)-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Config-Luban%204.11-F59E0B" alt="Luban 4.11" />
  <img src="https://img.shields.io/badge/Deploy-9--Container%20Docker%20Compose-2496ED?logo=docker&logoColor=white" alt="Docker Compose" />
</p>

`SimpleGoActor_Ylmj` 是面向**分布式棋牌/麻将服务端工程实践**的完整全栈项目：完整保留并重构经典幼麟四川麻将（`babykylin_scmj`）的**血战到底（xzdd）与血流成河（xlch）**核心玩法、番型结算与录像回放，服务端全面升级为 **Go 1.27.5 无锁 MPSC 邮箱组合式 Actor 模型 + 5 类微服务节点（Portal / Game / Room / Center / Insight）+ 显式 Protobuf/gRPC + RSA/AES 加密 WebSocket + etcd 服务发现与 Nacos 风格热更配置中心 + 二层逻辑分库 MongoDB（零 Redis）+ Luban 4.11.0 数值管线**；客户端全面重构为 **Vue 3 + TypeScript + Pinia** 16:9 响应式牌桌，完整复用原版四川麻将牌面图集与 62 个音效语音，通过 **9 容器 Docker Compose** 一键拉起开箱即玩。

> [!IMPORTANT]
> ### 🔥 欢迎加入技术交流 QQ 群
>
> [![点击一键加入 QQ 交流群](https://img.shields.io/badge/%E7%82%B9%E5%87%BB%E4%B8%80%E9%94%AE%E5%8A%A0%E5%85%A5%20QQ%20%E4%BA%A4%E6%B5%81%E7%BE%A4-1134247984-FF5722?style=for-the-badge&logo=qq&logoColor=white&labelColor=12B7F5)](https://qm.qq.com/q/JaZyZ28ywW)
> &nbsp;
> ![作者 QQ](https://img.shields.io/badge/%E4%BD%9C%E8%80%85%20QQ-1072772483-24292F?style=for-the-badge&logo=qq&logoColor=white&labelColor=EB1923)
>
> - **官方 QQ 交流群**：**[👉 点击这里一键加入「SimpleKtActor分布式游戏服务器」（群号：`1134247984`）](https://qm.qq.com/q/JaZyZ28ywW)**
> - **作者 QQ**：**`1072772483`**（欢迎交流游戏服务端架构、Actor 模型设计与本地部署问题）

---

## 系统架构与节点拓扑

```mermaid
flowchart LR
    Client["Vue 3 麻将客户端 (:5190)"] -->|1. HTTP POST /api/login| Portal["portal (:30000)"]
    Client -->|2. 加密 WS RSA+AES| Game1["game1 (:30100)"]
    Client -->|2. 加密 WS RSA+AES| Game2["game2 (:30101)"]

    Game1 -->|同步 gRPC 房号/在线路由| Center["center (:31300)"]
    Game2 -->|同步 gRPC 房号/在线路由| Center
    Game1 -->|同步 gRPC 进房/打牌| Room1["room1 (:31400)"]
    Game2 -->|同步 gRPC 进房/打牌| Room1
    Game1 -->|同步 gRPC 进房/打牌| Room2["room2 (:31401)"]
    Game2 -->|同步 gRPC 进房/打牌| Room2

    Room1 -.->|异步 PostGame 推牌桌帧| Game1
    Room1 -.->|异步 PostGame 推牌桌帧| Game2
    Room2 -.->|异步 PostGame 推牌桌帧| Game1
    Room2 -.->|异步 PostGame 推牌桌帧| Game2

    Admin["Insight 运维后台 (:30500)"] -->|JWT + gRPC 充卡/强解/监控| Center
    Admin -->|充房卡实时推送| Game1
    Admin -->|强解房间/查看牌桌| Room1

    Center --- DB[("MongoDB 二层分库<br/>simplegoactor_mj<br/>simplegoactor_insight")]
    Game1 --- DB
    Room1 --- DB
    Admin --- Etcd[("etcd v3.5<br/>服务发现 & 配置中心")]
```

### 9 容器集群端口与职责一览

默认宿主机端口采用 `+10000` 偏移（`RPC_CONFIG_PORT_OFFSET=10000`）：

| 容器服务 | 启动参数 | 宿主机对外端口 | 宿主机 RPC 端口 | 授权 MongoDB 分库 | 核心职责与承载 Actor |
| --- | --- | :---: | :---: | --- | --- |
| `portal` | `--kind=portal --id=1` | HTTP `30000` | `31000` | `insight` | 极简登录与公告入口：`/health`、`POST /api/login`（账号输入 + 微信 OAuth，无游客登录，签发短期 HMAC 票据并按负载分配 Game WS 地址）、`GET /api/bulletins` |
| `game1` ~ `game2` | `--kind=game --id=1..2` | WS `30100`~`30101` | `31200`~`31201` | `mj` + `insight` | 水平可扩展接入与大厅服：`SessionActor`（RSA+AES 加密长连接）、`AccountActor`（鉴权/创角/跨 Game 顶号互踢）、`PlayerActor`（金币/房卡/战绩/断线重连与房间代理） |
| `room1` ~ `room2` | `--kind=room --id=1..2` | — | `31400`~`31401` | `mj` | 独立麻将房间服：每间 6 位房号独占 1 个无锁 `RoomActor`，跨 Game 玩家同桌实时同步；向玩家推帧统一走非阻塞异步 `rpc.PostGame` 严防死锁 |
| `center` | `--kind=center --id=1` | — | `31300` | `mj` | 全局协调服：`RoomDirectoryActor`（全局唯一 6 位房号分配与低负载 Room 调度）、`OnlineRouteActor`（全服在线路由与跨 Game 顶号仲裁）、分布式逻辑时钟 |
| `insight` | `--kind=insight --id=1` | HTTP `30500` | `31500` | `insight` + `mj` | 运维后台 SPA：玩家检索与房卡/金币实时充扣（在线即时推包）、活跃房间监控与一键强解、历史战绩检索、公告/封禁/白名单、Nacos 风格配置中心、Etcd 浏览、节点与 Actor 监控 |
| `etcd` | v3.5.17 | `42379` | — | — | 服务发现、健康租约与动态配置中心（支持 `log/debug/deploy.yml` Watch 秒级热更） |
| `mongodb` | 5.0.14 | `47017` | — | 二层分库 | `simplegoactor_mj`（业务库）+ `simplegoactor_insight`（运维库），零 Redis |

---

## 核心玩法与工程亮点

- **原汁原味四川麻将双玩法**：
  - **血战到底（`xzdd`）**：108 张万/条/筒，支持换三张、定缺（强制优先打缺）、一家胡牌退出、三家胡或流局结束（查大叫、查花猪）。
  - **血流成河（`xlch`）**：胡牌后不退出继续摸打直至牌墙摸空，完整记录单局多次胡牌明细。
  - **全套规则与番型**：自摸加底/加番/不加、点杠花当点炮/当自摸、刮风下雨、呼叫转移（转雨）、抢杠胡、过胡拦截、清一色、对对胡、七对、龙七对、将对、将七对、门清、中张、金钩胡、海底捞月、天地胡、根数加番与封顶番数。
- **修复原版隐藏缺陷**：修复原版 `l7pairs`/`j7paris` 拼写赋值缺陷、战绩判空写反 bug、暗杠/弯杠/抢杠算分边界以及创房预扣与未开局解散退还房卡一致性问题。
- **单人 AI 调试 & 跨 Game 联机**：
  - 未开局房间内房主可一键 `+1 AI 机器人` / `一键补满 AI` / `清空 AI`，单人即可完整体验整局麻将流程。
  - 连在不同 `game1`/`game2` 节点的真人玩家输入同一 6 位房号即可跨服同桌对战；断线重连后自动恢复未结束房间并下发完整牌面快照（`RoomGameSyncPush`）。
- **社交、战绩与逐手录像回放**：
  - 支持房内自由文字聊天、9 条语音快捷短语（`fix_msg_1~9.mp3`）、表情包与 Web `MediaRecorder` 语音消息（无麦克风/非 HTTPS 自动友好降级提示）。
  - 大局结束自动归档至 `db_game_record`，客户端大厅战绩页支持按小局进入牌桌逐手播放、暂停、步进与倍速回放。
- **工程化无锁并发与运维闭环**：
  - 组合式 Go Actor（无锁 MPSC 无界队列），业务层零 `sync.Mutex`、零分布式锁；全协议采用 `camelCase` 字段与独立 `Ask`/`Answer` 消息对。
  - 内置 `Insight` 运维后台，支持在线给玩家发放房卡并实时推送客户端、查看活跃牌桌四家状态并一键强解（同步清理 Center 目录即时生效）、热更配置中心与 `slog.LevelVar` 秒级切日志级别。

---

## 快速启动（纯 Docker，宿主机无需安装 Go）

### 1. 一键编译、单测并启动 9 容器集群

```bat
deploy\start.bat
```

启动完成后可访问：
- **Portal 健康检查**：`http://127.0.0.1:30000/health`
- **Insight 运维后台**：`http://127.0.0.1:30500`（默认超级管理员账号 `admin` / 密码 `admin123`）

> 如需同时强制重新构建 Insight 运维前端，可传入：`deploy\start.bat --rebuild-admin`

### 2. 启动 Vue 3 四川麻将客户端

```bat
cd client
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5190`：
1. 输入自定义账号名（如 `alice`）点击 **账号登录**（无游客登录；配置微信凭证后可使用 **微信登录**）；
2. 首次登录进入创角页输入或随机生成昵称，自动获赠初始金币与房卡；
3. 大厅点击 **创建房间**（可选血战到底 / 血流成河与规则选项），进入牌桌后点击 **一键补满 AI** + **准备开局** 即可单人开打，或新开浏览器标签页登录另一账号输入 6 位房间号多端联机！

### 3. 优雅停止全部容器

```bat
deploy\stop.bat
```

---

## 协议与策划表导出

- **导出 Go 与 Vue 前端 Protobuf 协议**：
  ```bat
  protobuf\导出协议.bat
  ```
- **导出 Luban 4.11.0 麻将数值表**（`GlobalConfig`、`RoomRuleConfig`、`FanTypeConfig`、`QuickChatConfig`、`RandomNameConfig`）：
  ```bat
  excel\导出配置.bat
  ```

---

## 目录结构

```text
SimpleGoActor_Ylmj/
├── protobuf/           # 客户端与跨节点 RPC Protobuf 协议定义与一键导出脚本
├── excel/              # Luban 4.11.0 幼麟四川麻将策划数值表与一键导出脚本
├── server/             # Go 1.27.5 单模块多包服务端（portal / game / room / center / insight）
│   ├── common/         # Actor 框架、DI、配置中心、MongoDB 强类型查询、etcd、gRPC、加密、Luban
│   ├── portal/         # 极简登录与公告 HTTP 入口服
│   ├── game/           # 接入与大厅服（SessionActor / AccountActor / PlayerActor）
│   ├── room/           # 独立麻将房间服（RoomActor + 血战/血流核心引擎 + AI 机器人）
│   ├── center/         # 6 位房号目录与全局在线路由协调服
│   ├── insight/        # 运维管理后台 Go 服务
│   └── insight_admin/  # 运维管理后台 Vue 3 + Element Plus SPA
├── client/             # Vue 3 + TypeScript + Pinia 16:9 四川麻将客户端（含原版图集与音频）
├── deploy/             # 9 容器 Docker Compose 编排与一键启停脚本
└── newbiz/             # 项目架构与改造设计文档
```
