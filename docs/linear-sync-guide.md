# Linear 同步操作指南

## 前置准备

### 1. 安装 VS Code 扩展

在 VS Code 中安装以下扩展：
- **Linear** (官方扩展，ID: `linear.linear-connect`)
- 或者支持 MCP 的扩展（如 Claude Code、Cursor 等）

### 2. 配置 Linear API Key

`.vscode/mcp.json` 已配置好：
```json
{
  "servers": {
    "linear": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@mseep/linear-mcp"],
      "env": {
        "LINEAR_API_KEY": "${input:linear-api-key}"
      }
    }
  }
}
```

### 3. 重启 VS Code

1. 按 `Ctrl+Shift+P`
2. 输入 `Developer: Reload Window`
3. 确认 Linear MCP 已连接（底部状态栏或扩展面板）

---

## 同步步骤

### 方法一：使用 MCP 命令（推荐）

在 VS Code 的终端或命令面板中：

1. **打开计划文件**：`.cursor/plans/chat2_四阶段重排_7c98b1a1.plan.md`

2. **对 AI 助手说**：
   ```
   把这个 Markdown 计划同步到 Linear，按 Phase 下的 Task 创建 todo
   ```

3. **确认创建范围**：
   - Phase 1: 3 个 Task（已完成，可跳过）
   - Phase 2: 5 个 Task
   - Phase 3: 5 个 Task
   - Phase 4: 4 个 Task
   - **总计：17 个 Linear issue**

### 方法二：手动创建 Issue

如果 MCP 不可用，在 Linear 界面手动创建：

#### Team: `CHA`

#### Phase 2 - 前端 UI 开发（Mock）

1. `[Chat2 Phase 2] 前端 UI / 布局与会话侧栏`
   - Description: ChatPage 左侧 SessionList，右侧 ChatPanel + MessageInput，Zustand stores

2. `[Chat2 Phase 2] 前端 UI / 消息与 Markdown`
   - Description: MessageBubble 样式，MarkdownRenderer + 代码高亮，流式打字效果

3. `[Chat2 Phase 2] 前端 UI / 思考过程 UI（Mock）`
   - Description: Message 类型含 reasoning_content，Mock SSE，Collapse 思考过程区块

4. `[Chat2 Phase 2] 前端 UI / 模型选择器（Mock）`
   - Description: 下拉选择 Flash/Pro，思考开关，settingsStore 持久化

5. `[Chat2 Phase 2] 前端 UI / 设置与空状态`
   - Description: 设置抽屉，欢迎页，发送中禁用，错误 Toast

#### Phase 3 - 后端开发 + DeepSeek 对话

6. `[Chat2 Phase 3] 后端 / 数据层`
   - Description: sessions/messages 表，Alembic 迁移，CRUD API

7. `[Chat2 Phase 3] 后端 / LLM 适配器`
   - Description: 移植 OpenAICompatAdapter，stream_chat 产出 SSE

8. `[Chat2 Phase 3] 后端 / 对话服务`
   - Description: chat_service.stream_chat 完整流程

9. `[Chat2 Phase 3] 后端 / 前端接入真实 API`
   - Description: 移除 Mock，解析真实 SSE，模型切换器

10. `[Chat2 Phase 3] 后端 / 思考模式联调`
    - Description: Pro 思考模式参数，流式验证

#### Phase 4 - 双模式

11. `[Chat2 Phase 4] 双模式 / 后端双模式 API 契约`
    - Description: 对话/推理服务参数，端点设计

12. `[Chat2 Phase 4] 双模式 / 前端模式 UX`
    - Description: Tab 切换，参数锁定，模式 UX

13. `[Chat2 Phase 4] 双模式 / 错误与边界`
    - Description: 错误处理，Abort 停止生成

14. `[Chat2 Phase 4] 双模式 / 文档与回归`
    - Description: README 补充，回归测试

---

## 同步后操作

### 每开始一个 Task

对 AI 说：
```
开始做 CHA-xxx [任务名]
```

AI 会：
- 更新 Linear 状态为 `In Progress`
- 推荐分支名
- 创建分支（如果确认）

### 每完成一个 Task

对 AI 说：
```
CHA-xxx 做完了
```

AI 会：
- 更新 Linear 状态为 `Done`
- 提示 commit + push

### 每完成一个 Phase

1. 确认所有 Task 都 `Done`
2. AI 会自动提示 commit + push
3. 分支合并到 main（如需要）

---

## 常见问题

### Q: MCP 连接失败？
A: 检查：
1. `.vscode/mcp.json` 是否存在
2. API key 是否正确
3. Node.js 是否已安装（npx 需要）
4. 尝试手动运行：`npx -y @mseep/linear-mcp`

### Q: API key 无效？
A: 到 Linear Settings > API > Personal API Keys 重新生成

### Q: Issue 创建重复？
A: 使用标题格式 `[Chat2 Phase N] Phase名 / Task名` 搜索是否已存在

---

## 命令速查

| 操作 | 对 AI 说 |
|------|---------|
| 开始任务 | `开始做 CHA-123` |
| 暂停任务 | `暂停 CHA-123` |
| 完成任务 | `CHA-123 做完了` |
| 同步计划 | `把这个计划同步到 Linear` |
| 查看状态 | `CHA-123 状态如何？` |

---

## 下一步

1. ✅ 在 VS Code 打开 `E:\LHX\AI\vibecoding\chat2`
2. ✅ 确认 Linear MCP 已连接
3. ⏳ 同步计划到 Linear
4. ⏳ 开始 Phase 2 Task 1
