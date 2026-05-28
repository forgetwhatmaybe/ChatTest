---
name: Chat2 四阶段重排
overview: 按「先健康检查 → 前端 UI（Mock）→ 后端 DeepSeek + 思考过程 UI → 双模式（对话/推理）」重排 chat2 四阶段；复用 sibling 项目 chat 的成熟实现模式，并遵循 colloquial-dev-workflow 的 Linear + 每 Phase Git 同步规则。
todos:
  - id: phase-1-health
    content: "Phase 1: 从 chat 复制骨架、/health 前后端联调、README、Linear+Git"
    status: completed
  - id: phase-2-frontend-mock
    content: "Phase 2: 全量前端 UI + Mock SSE（含思考折叠区）+ 模型选择器"
    status: pending
  - id: phase-3-backend-deepseek
    content: "Phase 3: SQLite/会话 CRUD、DeepSeek 适配器、真实 SSE 联调思考 UI"
    status: pending
  - id: phase-4-dual-mode
    content: "Phase 4: 对话(Flash)与推理(Pro)双模式 API/UX、停止生成、回归文档"
    status: pending
isProject: false
---

# Chat2 类 ChatGPT 系统 — 四阶段重排规划

## 与上一版规划的差异


| 维度      | 原规划         | 本规划（按你的要求）                             |
| ------- | ----------- | -------------------------------------- |
| Phase 1 | MVP 全栈对话    | **项目创建 + 前后端健康检查**                     |
| Phase 2 | 体验增强        | **纯前端 UI（Mock 数据）**                    |
| Phase 3 | 上下文治理       | **后端 DeepSeek + 思考过程展示 UI 联调**         |
| Phase 4 | RAG/桌面      | **DeepSeek 对话模型 + 推理模式双接口**            |
| Kimi    | Phase 1 即接入 | **本四阶段仅 DeepSeek**；Kimi 可作为 Phase 5 扩展 |


**参考实现**：同级目录 `[chat](e:\LHX\AI\vibecoding\chat)` 已完成 Phase 1–3 同类工作，chat2 应**复制架构与关键文件**后按本规划裁剪（避免从零踩坑）。

**工作流规范**：`[chat2/colloquial-dev-workflow.instructions.md](e:\LHX\AI\vibecoding\chat2\colloquial-dev-workflow.instructions.md)` — Linear 团队 `CHA`，每 Phase 验收通过后 **commit + push**，每 Task 同步 Linear 状态。

---

## 全局技术栈（不变）

```mermaid
flowchart LR
  subgraph phase2 [Phase2_Mock]
    FE[React_Vite_TS]
  end
  subgraph phase3plus [Phase3_4_Live]
    FE2[React]
    BE[FastAPI_SQLite]
    DS[DeepSeek_API]
  end
  FE -.->|mock SSE| FE
  FE2 --> BE --> DS
```




| 层级  | 技术                                                   |
| --- | ---------------------------------------------------- |
| 前端  | React 18 + Vite + TypeScript + Ant Design（与 chat 一致） |
| 后端  | FastAPI + SQLAlchemy 2 + Alembic + SQLite            |
| LLM | OpenAI SDK 兼容，`OpenAICompatAdapter`（见 chat 适配器）      |
| 配置  | `backend/.env`：`DEEPSEEK_API_KEY`                    |


### DeepSeek 双模式（Phase 4 目标）


| 模式     | 模型示例                | API 行为                                                   | 前端表现                                  |
| ------ | ------------------- | -------------------------------------------------------- | ------------------------------------- |
| **对话** | `deepseek-v4-flash` | `thinking: disabled`                                     | 仅展示 `content` 流                       |
| **推理** | `deepseek-v4-pro`   | `extra_body.thinking.enabled` + `reasoning_effort: high` | 先流式 `reasoning`，再 `content`；可折叠「思考过程」 |


SSE 事件类型（与 chat 对齐）：

```typescript
type SSEEvent =
  | { type: 'reasoning'; content: string }
  | { type: 'content'; content: string }
  | { type: 'saved'; message_id: string; session_id: string }
  | { type: 'done'; usage?: object }
  | { type: 'error'; message: string };
```

思考过程 UI 参考：`[chat/frontend/src/components/ChatPanel/MessageBubble.tsx](e:\LHX\AI\vibecoding\chat\frontend\src\components\ChatPanel\MessageBubble.tsx)` — Ant Design `Collapse` 展示 `reasoning_content`。

---

## 工作流：Linear + Git（每 Phase）

遵循 `[colloquial-dev-workflow.instructions.md](e:\LHX\AI\vibecoding\chat2\colloquial-dev-workflow.instructions.md)`：

1. **计划格式**：`## Phase N - 名称` + `### Task N - 名称` + checklist（便于 MCP 导入 Linear）
2. **Linear**：团队 `CHA`；每个 Task 一条 issue；标题格式 `[Chat2 Phase N] Phase名 / Task名`
3. **执行中**：开始 Task → issue 置 `In Progress`；Task 验收通过 → 立即 `Done`（不批量拖到 Phase 末）
4. **Git**：每 Phase 验收后
  - 分支：`feature/CHA-xxx-phase-N-slug` 或 `phase/N-short-name`
  - **commit + push** 到 `project.repo`（配置为 ChatTest 仓库时需先 init remote）
5. **认证顺序**：`.vscode/mcp.json` Linear MCP → Linear API skill → 浏览器兜底

执行本规划前，先将本文件同步到 Linear（用户口令：「把这个 Markdown 计划同步到 Linear」）。

---

## Phase 1 — 项目创建与接口健康度

**目标**：monorepo 可启动；前后端 `/health` 互通；无 LLM 业务。  
**工期**：1–2 天  
**Git 分支建议**：`phase/1-scaffold-health`

### Task 1 - 初始化 monorepo

- 从 `[chat](e:\LHX\AI\vibecoding\chat)` 复制最小骨架到 `chat2/`：`frontend/`、`backend/`、`README.md`（中文启动说明）
- `backend/.env.example` 含 `DEEPSEEK_API_KEY` 占位
- `git init`，首次 commit

### Task 2 - 后端健康检查

- `GET /health` → `{ status, db }`（DB 可仅 ping 连接）
- CORS：`http://localhost:5173`
- 可选：`GET /api/providers` 返回 DeepSeek 是否已配置 Key（不返回密钥）

### Task 3 - 前端健康联调

- Vite 代理或 `VITE_API_BASE_URL` 指向后端
- 首页/调试页调用 `/health`，展示绿/红状态
- README：前后端启动命令（中文）

### 验收标准

- `uvicorn` + `npm run dev` 同时运行
- 浏览器可见 backend health 成功
- Linear Phase 1 全部 Task Done；**push 本 Phase 分支**

### 依赖

无

---

## Phase 2 — 前端 UI 开发（Mock）

**目标**：完整类 ChatGPT 界面，**不依赖真实 LLM**；用 Mock SSE 验证交互。  
**工期**：约 1 周  
**Git 分支建议**：`phase/2-frontend-ui-mock`

### Task 1 - 布局与会话侧栏

- `ChatPage`：左侧 `SessionList`（新建/切换/删除/置顶）
- 右侧 `ChatPanel` + `MessageInput`
- Zustand：`sessionStore`、`chatStore`

### Task 2 - 消息与 Markdown

- `MessageBubble`：user/assistant 样式区分
- `MarkdownRenderer` + 代码高亮
- 流式打字效果（Mock `content` 事件）

### Task 3 - 思考过程 UI（Mock）

- `Message` 类型含 `reasoning_content`（对齐 `[chat/types/chat.ts](e:\LHX\AI\vibecoding\chat\frontend\src\types\chat.ts)`）
- Mock SSE 先发 `reasoning` 再发 `content`（参考 `[chat/api/mock/chat.ts](e:\LHX\AI\vibecoding\chat\frontend\src\api\mock\chat.ts)`）
- `Collapse`「思考过程」区块；流式时 `streamingReasoning` 实时更新

### Task 4 - 模型选择器（Mock）

- 下拉：DeepSeek-V4 Flash（对话）、DeepSeek-V4 Pro（思考）— 仅 UI 状态
- 「思考」开关：Pro 模型默认开；Flash 隐藏开关
- `settingsStore` 持久化 `llmModel`、`thinking`

### Task 5 - 设置与空状态

- 设置抽屉：temperature、max_tokens（仅本地）
- 新对话欢迎页、发送中禁用、错误 Toast

### 验收标准

- 全程 Mock，刷新后会话可存 localStorage 或内存（本阶段可不接 DB）
- Mock 推理模式可看到思考折叠区 + 最终回答
- **实机页面走查**（项目 memory 要求每 Phase 完成后页面测试）
- Linear + Git push

### 依赖

Phase 1

---

## Phase 3 — 后端开发 + DeepSeek 对话 + 思考 UI 联调

**目标**：真实 DeepSeek **对话模式** 流式可用；思考过程从 API `reasoning_content` 推到前端已有 UI。  
**工期**：约 1–2 周  
**Git 分支建议**：`phase/3-backend-deepseek-thinking`

### Task 1 - 数据层

- 表：`sessions`、`messages`（`reasoning_content` 字段）
- Alembic 迁移；`GET/POST/DELETE /api/sessions` CRUD

### Task 2 - LLM 适配器（DeepSeek only）

- 移植 `[OpenAICompatAdapter](e:\LHX\AI\vibecoding\chat\backend\app\adapters\llm\openai_compat.py)`
- `stream_chat` 产出 `reasoning` / `content` / `done`
- `POST /api/chat/completions` → `text/event-stream`

### Task 3 - 对话服务

- `chat_service.stream_chat`：存 user → 加载 history → 调适配器 → 存 assistant（含 `reasoning_content`）
- 请求体：`session_id`, `message`, `provider`, `model`, `thinking`, `temperature`, `max_tokens`

### Task 4 - 前端接入真实 API

- 移除 Mock 开关或保留 `VITE_USE_MOCK`
- `chatStore` 解析真实 SSE（`reasoning` + `content` + `saved` + `done`）
- 模型切换器绑定后端 `GET /api/providers`

### Task 5 - 思考模式联调（DeepSeek Pro）

- `thinking=true` 时适配器带 `extra_body.thinking.enabled`
- 验证：流式思考区有内容 → 回答区有内容 → 刷新后历史保留思考文本
- Pro 思考模式 `temperature=1`（API 限制，适配器内处理）

### 验收标准

- `deepseek-v4-flash` 对话模式：无思考块或思考为空，回答正常
- `deepseek-v4-pro` + 思考开：思考折叠区流式更新，回答紧随其后
- 多会话持久化到 SQLite
- Linear + Git push

### 依赖

Phase 2（思考 UI 已存在，本 Phase 接真 API）

---

## Phase 4 — DeepSeek 双服务：对话模型 + 推理模式

**目标**：产品层明确区分两种服务入口，后端路由/参数清晰，前端模式切换无歧义。  
**工期**：约 1 周  
**Git 分支建议**：`phase/4-dual-mode-chat-reasoner`

### Task 1 - 后端双模式 API 契约

- **对话服务**：`model=deepseek-v4-flash`，`thinking=false`，优化延迟与成本
- **推理服务**：`model=deepseek-v4-pro`，`thinking=true`，`reasoning_effort=high`
- 可选：显式端点
  - `POST /api/chat/completions` — 对话
  - `POST /api/reasoning/completions` — 推理（内部复用同一 adapter，固定参数）
- 或单端点 + `mode: "chat" | "reasoner"` 字段（二选一，文档写清）

### Task 2 - 前端模式 UX

- 顶部 Tab/分段：**对话** | **推理**
- 对话模式：锁定 Flash，隐藏思考开关
- 推理模式：锁定 Pro，强制思考开，思考区默认展开或流式时自动展开
- 模式切换不串历史参数（同 session 可混用，DB 按 message 存 `mode` 元数据可选）

### Task 3 - 错误与边界

- Key 缺失 / 429 / 上下文超长 — 统一 `error` SSE + 中文提示
- Abort 停止生成：前端 `AbortController` + 后端 cancel stream

### Task 4 - 文档与回归

- README 补充：两种模式适用场景、env、示例 curl
- 回归清单：Flash 对话、Pro 推理、停止、刷新恢复

### 验收标准

- 对话模式与推理模式各至少完成 1 次端到端实机测试
- 推理模式思考 chunk 数量 > 0（参考 chat 项目：约 200+ reasoning events）
- Linear + Git push；可开 PR 合并 `main`

### 依赖

Phase 3

---

## Phase 路线图

```mermaid
flowchart LR
  P1[Phase1_健康检查]
  P2[Phase2_前端Mock]
  P3[Phase3_后端与思考联调]
  P4[Phase4_双模式]
  P1 --> P2 --> P3 --> P4
```




| Phase | 前端              | 后端               | 模型                    |
| ----- | --------------- | ---------------- | --------------------- |
| 1     | health 页        | `/health`        | 无                     |
| 2     | 全量 UI + Mock 思考 | 无/可选 stub        | Mock                  |
| 3     | 接真 API          | DeepSeek 流式 + DB | Flash + Pro 思考        |
| 4     | 双模式 UX          | 对话/推理双契约         | Flash vs Pro+thinking |


---

## 建议目录结构（chat2）

```text
chat2/
├── frontend/src/
│   ├── api/           # chat.ts, mock/chat.ts, sessions.ts
│   ├── components/ChatPanel/  # MessageBubble, MessageInput
│   ├── stores/        # chatStore, sessionStore, settingsStore
│   └── pages/ChatPage/
├── backend/app/
│   ├── routers/       # chat.py, sessions.py, health.py
│   ├── adapters/llm/  # openai_compat.py
│   └── services/      # chat_service.py
├── docs/plans/        # 本规划副本，供 Linear 同步
└── colloquial-dev-workflow.instructions.md
```

---

## 环境变量

```env
DEEPSEEK_API_KEY=sk-...
DEEPSEEK_BASE_URL=https://api.deepseek.com
DATABASE_URL=sqlite+aiosqlite:///./data/chat.db
CORS_ORIGINS=http://localhost:5173
```

---

## 后续扩展（本四阶段外）

- **Phase 5**：Kimi 接入（chat 项目已验证差异点）
- RAG 文件上传、部署、Tauri 桌面壳

---

## 风险

1. **chat2 工作区当前为空**：Phase 1 应从 `chat` 复制骨架，勿重复造轮子
2. **DeepSeek 模型名**：以官方文档为准（chat 使用 `deepseek-v4-flash` / `deepseek-v4-pro`，若 API 变更需同步适配器）
3. **思考 UI 在 Phase 2 用 Mock 验证**：Phase 3 只接 API，避免 UI 与流式协议同时调试

