# Chat2 Linear 任务清单

> **Team**: `CHA`
> **项目**: Chat2
> **仓库**: https://github.com/forgetwhatmaybe/ChatTest.git

---

## Phase 1 - 项目创建与接口健康度 ✅ (已完成)

- [x] Task 1 - 初始化 monorepo
- [x] Task 2 - 后端健康检查
- [x] Task 3 - 前端健康联调

---

## Phase 2 - 前端 UI 开发（Mock）

**目标**: 完整类 ChatGPT 界面，不依赖真实 LLM；用 Mock SSE 验证交互。
**工期**: 约 1 周
**分支建议**: `phase/2-frontend-ui-mock`

### Issue 1

**标题**: `[Chat2 Phase 2] 前端 UI / 布局与会话侧栏`

**描述**:
```markdown
## 目标
ChatPage：左侧 SessionList（新建/切换/删除/置顶），右侧 ChatPanel + MessageInput

## 技术要点
- Zustand：sessionStore、chatStore
- 响应式布局
- 会话列表管理

## 验收标准
- [ ] 左侧会话列表可正常切换
- [ ] 右侧聊天面板正确显示
- [ ] Zustand stores 状态管理正常

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 2 - 前端 UI 开发（Mock）
- Source Task: Task 1 - 布局与会话侧栏
- Sync Key: chat2-phase-2::phase-2-frontend-ui-mock::task-1-layout-session-sidebar
```

**标签**: `frontend`, `phase-2`, `ui`

---

### Issue 2

**标题**: `[Chat2 Phase 2] 前端 UI / 消息与 Markdown`

**描述**:
```markdown
## 目标
MessageBubble：user/assistant 样式区分，MarkdownRenderer + 代码高亮

## 技术要点
- 流式打字效果（Mock content 事件）
- Markdown 渲染 + 语法高亮
- 消息气泡样式

## 验收标准
- [ ] 用户/助手消息样式区分明显
- [ ] Markdown 代码块正确高亮
- [ ] 流式打字效果流畅

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 2 - 前端 UI 开发（Mock）
- Source Task: Task 2 - 消息与 Markdown
- Sync Key: chat2-phase-2::phase-2-frontend-ui-mock::task-2-message-markdown
```

**标签**: `frontend`, `phase-2`, `markdown`

---

### Issue 3

**标题**: `[Chat2 Phase 2] 前端 UI / 思考过程 UI（Mock）`

**描述**:
```markdown
## 目标
Mock SSE 先发 reasoning 再发 content，Collapse「思考过程」区块

## 技术要点
- Message 类型含 reasoning_content（对齐 chat/types/chat.ts）
- Mock SSE 流式协议
- Ant Design Collapse 组件
- streamingReasoning 实时更新

## 验收标准
- [ ] 思考过程折叠区正常展开/收起
- [ ] 流式时思考区实时更新
- [ ] 最终回答正确显示

## 参考
- [chat/types/chat.ts](e:\LHX\AI\vibecoding\chat\frontend\src\types\chat.ts)
- [chat/api/mock/chat.ts](e:\LHX\AI\vibecoding\chat\frontend\src\api\mock\chat.ts)

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 2 - 前端 UI 开发（Mock）
- Source Task: Task 3 - 思考过程 UI（Mock）
- Sync Key: chat2-phase-2::phase-2-frontend-ui-mock::task-3-thinking-ui-mock
```

**标签**: `frontend`, `phase-2`, `thinking-ui`

---

### Issue 4

**标题**: `[Chat2 Phase 2] 前端 UI / 模型选择器（Mock）`

**描述**:
```markdown
## 目标
下拉选择：DeepSeek-V4 Flash（对话）、DeepSeek-V4 Pro（思考）

## 技术要点
- 模型下拉选择器 UI
- 「思考」开关：Pro 模型默认开；Flash 隐藏开关
- settingsStore 持久化 llmModel、thinking

## 验收标准
- [ ] 模型切换正常
- [ ] Pro 模型显示思考开关，Flash 隐藏
- [ ] 设置持久化到本地

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 2 - 前端 UI 开发（Mock）
- Source Task: Task 4 - 模型选择器（Mock）
- Sync Key: chat2-phase-2::phase-2-frontend-ui-mock::task-4-model-selector-mock
```

**标签**: `frontend`, `phase-2`, `settings`

---

### Issue 5

**标题**: `[Chat2 Phase 2] 前端 UI / 设置与空状态`

**描述**:
```markdown
## 目标
设置抽屉：temperature、max_tokens（仅本地），新对话欢迎页

## 技术要点
- 设置抽屉组件
- temperature、max_tokens 配置
- 新对话欢迎页
- 发送中禁用、错误 Toast

## 验收标准
- [ ] 设置可正常调整
- [ ] 新对话显示欢迎页
- [ ] 发送中按钮禁用
- [ ] 错误提示正常显示

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 2 - 前端 UI 开发（Mock）
- Source Task: Task 5 - 设置与空状态
- Sync Key: chat2-phase-2::phase-2-frontend-ui-mock::task-5-settings-empty-state
```

**标签**: `frontend`, `phase-2`, `ux`

---

## Phase 3 - 后端开发 + DeepSeek 对话 + 思考 UI 联调

**目标**: 真实 DeepSeek 对话模式流式可用；思考过程从 API reasoning_content 推到前端已有 UI。
**工期**: 约 1–2 周
**分支建议**: `phase/3-backend-deepseek-thinking`

### Issue 6

**标题**: `[Chat2 Phase 3] 后端 / 数据层`

**描述**:
```markdown
## 目标
表：sessions、messages（reasoning_content 字段），Alembic 迁移

## 技术要点
- SQLAlchemy 2 模型定义
- sessions 表：id, title, created_at, updated_at
- messages 表：id, session_id, role, content, reasoning_content, created_at
- Alembic 迁移脚本
- CRUD API: GET/POST/DELETE /api/sessions

## 验收标准
- [ ] 数据库表创建成功
- [ ] 迁移脚本可正常执行
- [ ] Session CRUD API 正常工作
- [ ] Message 正确关联 Session

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 3 - 后端开发 + DeepSeek 对话 + 思考 UI 联调
- Source Task: Task 1 - 数据层
- Sync Key: chat2-phase-3::phase-3-backend-deepseek::task-1-data-layer
```

**标签**: `backend`, `phase-3`, `database`

---

### Issue 7

**标题**: `[Chat2 Phase 3] 后端 / LLM 适配器`

**描述**:
```markdown
## 目标
移植 OpenAICompatAdapter，stream_chat 产出 reasoning / content / done

## 技术要点
- 从 chat 项目移植适配器
- POST /api/chat/completions → text/event-stream
- SSE 事件类型：reasoning, content, saved, done, error
- OpenAI SDK 兼容接口

## 验收标准
- [ ] 适配器可正确调用 DeepSeek API
- [ ] SSE 流式输出正常
- [ ] reasoning 和 content 事件正确分离

## 参考
- [OpenAICompatAdapter](e:\LHX\AI\vibecoding\chat\backend\app\adapters\llm\openai_compat.py)

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 3 - 后端开发 + DeepSeek 对话 + 思考 UI 联调
- Source Task: Task 2 - LLM 适配器（DeepSeek only）
- Sync Key: chat2-phase-3::phase-3-backend-deepseek::task-2-llm-adapter
```

**标签**: `backend`, `phase-3`, `llm`

---

### Issue 8

**标题**: `[Chat2 Phase 3] 后端 / 对话服务`

**描述**:
```markdown
## 目标
chat_service.stream_chat：完整对话流程

## 技术要点
- 存 user message → 加载 history → 调适配器 → 存 assistant（含 reasoning_content）
- 请求体：session_id, message, provider, model, thinking, temperature, max_tokens
- 历史消息加载
- 流式响应处理

## 验收标准
- [ ] 用户消息正确保存
- [ ] 历史消息正确加载
- [ ] 助手回复（含思考）正确保存
- [ ] 流式响应完整

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 3 - 后端开发 + DeepSeek 对话 + 思考 UI 联调
- Source Task: Task 3 - 对话服务
- Sync Key: chat2-phase-3::phase-3-backend-deepseek::task-3-chat-service
```

**标签**: `backend`, `phase-3`, `service`

---

### Issue 9

**标题**: `[Chat2 Phase 3] 后端 / 前端接入真实 API`

**描述**:
```markdown
## 目标
移除 Mock 开关，chatStore 解析真实 SSE

## 技术要点
- 移除 VITE_USE_MOCK 或保留切换
- chatStore 解析真实 SSE（reasoning + content + saved + done）
- 模型切换器绑定后端 GET /api/providers
- 错误处理

## 验收标准
- [ ] 前端可连接真实后端 API
- [ ] SSE 解析正确
- [ ] 模型切换器显示后端提供的模型列表
- [ ] 错误提示正常

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 3 - 后端开发 + DeepSeek 对话 + 思考 UI 联调
- Source Task: Task 4 - 前端接入真实 API
- Sync Key: chat2-phase-3::phase-3-backend-deepseek::task-4-frontend-real-api
```

**标签**: `frontend`, `backend`, `phase-3`, `integration`

---

### Issue 10

**标题**: `[Chat2 Phase 3] 后端 / 思考模式联调`

**描述**:
```markdown
## 目标
thinking=true 时适配器带 extra_body.thinking.enabled，验证流式思考

## 技术要点
- DeepSeek Pro 思考模式参数：extra_body.thinking.enabled, reasoning_effort=high
- Pro 思考模式 temperature=1（API 限制）
- 流式思考区内容验证
- 历史消息保留思考文本

## 验收标准
- [ ] deepseek-v4-flash 对话模式：无思考块或思考为空，回答正常
- [ ] deepseek-v4-pro + 思考开：思考折叠区流式更新，回答紧随其后
- [ ] 多会话持久化到 SQLite
- [ ] 刷新后历史保留思考文本

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 3 - 后端开发 + DeepSeek 对话 + 思考 UI 联调
- Source Task: Task 5 - 思考模式联调（DeepSeek Pro）
- Sync Key: chat2-phase-3::phase-3-backend-deepseek::task-5-thinking-integration
```

**标签**: `backend`, `frontend`, `phase-3`, `thinking`

---

## Phase 4 - DeepSeek 双服务：对话模型 + 推理模式

**目标**: 产品层明确区分两种服务入口，后端路由/参数清晰，前端模式切换无歧义。
**工期**: 约 1 周
**分支建议**: `phase/4-dual-mode-chat-reasoner`

### Issue 11

**标题**: `[Chat2 Phase 4] 双模式 / 后端双模式 API 契约`

**描述**:
```markdown
## 目标
对话服务 vs 推理服务：模型、参数、端点设计

## 技术要点
- 对话服务：model=deepseek-v4-flash, thinking=false
- 推理服务：model=deepseek-v4-pro, thinking=true, reasoning_effort=high
- 端点选择：
  - 方案 A: POST /api/chat/completions（对话）+ POST /api/reasoning/completions（推理）
  - 方案 B: 单端点 + mode: "chat" | "reasoner" 字段
- 文档清晰说明

## 验收标准
- [ ] 两种模式 API 契约清晰
- [ ] 参数验证正确
- [ ] 文档完整

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 4 - DeepSeek 双服务：对话模型 + 推理模式
- Source Task: Task 1 - 后端双模式 API 契约
- Sync Key: chat2-phase-4::phase-4-dual-mode::task-1-api-contract
```

**标签**: `backend`, `phase-4`, `api`

---

### Issue 12

**标题**: `[Chat2 Phase 4] 双模式 / 前端模式 UX`

**描述**:
```markdown
## 目标
顶部 Tab/分段：对话 | 推理，模式切换 UX

## 技术要点
- 顶部 Tab 或分段控件
- 对话模式：锁定 Flash，隐藏思考开关
- 推理模式：锁定 Pro，强制思考开
- 思考区默认展开或流式时自动展开
- 模式切换不串历史参数

## 验收标准
- [ ] Tab 切换正常
- [ ] 对话模式只显示 Flash
- [ ] 推理模式只显示 Pro 且思考开启
- [ ] 同 session 可混用模式

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 4 - DeepSeek 双服务：对话模型 + 推理模式
- Source Task: Task 2 - 前端模式 UX
- Sync Key: chat2-phase-4::phase-4-dual-mode::task-2-mode-ux
```

**标签**: `frontend`, `phase-4`, `ux`

---

### Issue 13

**标题**: `[Chat2 Phase 4] 双模式 / 错误与边界`

**描述**:
```markdown
## 目标
Key 缺失 / 429 / 上下文超长 — 统一 error SSE + 中文提示，Abort 停止生成

## 技术要点
- 错误场景：Key 缺失, 429 限流, 上下文超长, 网络错误
- 统一 error SSE 格式
- 中文错误提示
- Abort 停止生成：前端 AbortController + 后端 cancel stream

## 验收标准
- [ ] 所有错误场景有中文提示
- [ ] error SSE 格式统一
- [ ] 停止生成按钮正常
- [ ] 前端 Abort + 后端 cancel 正常

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 4 - DeepSeek 双服务：对话模型 + 推理模式
- Source Task: Task 3 - 错误与边界
- Sync Key: chat2-phase-4::phase-4-dual-mode::task-3-error-handling
```

**标签**: `backend`, `frontend`, `phase-4`, `error-handling`

---

### Issue 14

**标题**: `[Chat2 Phase 4] 双模式 / 文档与回归`

**描述**:
```markdown
## 目标
README 补充：两种模式适用场景、env、示例 curl，回归测试

## 技术要点
- README 补充两种模式说明
- 适用场景描述
- 环境变量配置示例
- curl 命令示例
- 回归测试清单

## 验收标准
- [ ] README 文档完整
- [ ] 对话模式与推理模式各至少完成 1 次端到端实机测试
- [ ] 推理模式思考 chunk 数量 > 0（约 200+ reasoning events）
- [ ] 回归清单所有项通过

## 回归清单
- [ ] Flash 对话正常
- [ ] Pro 推理正常
- [ ] 停止生成正常
- [ ] 刷新恢复历史正常
- [ ] 思考过程显示正常

## 来源
- Source Plan: .cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md
- Source Container: Phase 4 - DeepSeek 双服务：对话模型 + 推理模式
- Source Task: Task 4 - 文档与回归
- Sync Key: chat2-phase-4::phase-4-dual-mode::task-4-docs-regression
```

**标签**: `docs`, `testing`, `phase-4`

---

## 快速创建指南

在 Linear 中创建时的通用字段：

- **Team**: `CHA`
- **Project**: Chat2（如已创建）
- **优先级**: 按 Phase 顺序
- **Labels**: 按上方每个 Issue 的标签添加

### 标题格式
```
[Chat2 Phase N] 模块 / 任务名称
```

### 描述模板
每个 Issue 的描述已包含：
- 目标说明
- 技术要点
- 验收标准（checklist）
- 来源元数据（用于后续重新同步）

---

## 同步统计

| Phase | Task 数量 | 状态 |
|-------|----------|------|
| Phase 1 | 3 | ✅ 已完成 |
| Phase 2 | 5 | ⏳ 待创建 |
| Phase 3 | 5 | ⏳ 待创建 |
| Phase 4 | 4 | ⏳ 待创建 |
| **总计** | **17** | **14 待创建** |

---

## 下一步

1. ✅ 在 Linear 中按上述列表创建 14 个 Issue
2. ⏳ 创建完成后，从 Phase 2 Task 1 开始
3. ⏳ 对我说：`开始做 CHA-xxx 布局与会话侧栏`
