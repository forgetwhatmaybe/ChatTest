# Chat2 — Linear 同步记录

同步时间：2026-05-27  
团队：**CHA**（Chatv1）  
规划来源：`chat2_四阶段重排_7c98b1a1.plan.md`

## 当前进行中

Phase 1 已完成（代码）。请在 Linear 将 CHA-4、CHA-5、CHA-6、CHA-7 标为 **Done**（MCP 暂不可用时可手动更新）。

下一步：**Phase 2** — [CHA-8](https://linear.app/picvideo/issue/CHA-8) 布局与会话侧栏

## Phase 父议题

| Phase | Issue | 状态 |
|-------|-------|------|
| 1 项目创建与接口健康度 | [CHA-4](https://linear.app/picvideo/issue/CHA-4) | Done（待同步） |
| 2 前端 UI（Mock） | [CHA-1](https://linear.app/picvideo/issue/CHA-1) | Backlog |
| 3 后端 DeepSeek + 思考 UI | [CHA-3](https://linear.app/picvideo/issue/CHA-3) | Backlog |
| 4 DeepSeek 双服务 | [CHA-2](https://linear.app/picvideo/issue/CHA-2) | Backlog |

## Task 子议题（按执行顺序）

### Phase 1

| # | Issue | 任务 | 状态 | 阻塞 |
|---|-------|------|------|------|
| 1 | [CHA-5](https://linear.app/picvideo/issue/CHA-5) | 初始化 monorepo | In Progress | — |
| 2 | [CHA-6](https://linear.app/picvideo/issue/CHA-6) | 后端健康检查 | Todo | CHA-5 |
| 3 | [CHA-7](https://linear.app/picvideo/issue/CHA-7) | 前端健康联调 | Todo | CHA-6 |

### Phase 2

| # | Issue | 任务 | 阻塞 |
|---|-------|------|------|
| 1 | [CHA-8](https://linear.app/picvideo/issue/CHA-8) | 布局与会话侧栏 | CHA-7 |
| 2 | [CHA-10](https://linear.app/picvideo/issue/CHA-10) | 消息与 Markdown | CHA-8 |
| 3 | [CHA-11](https://linear.app/picvideo/issue/CHA-11) | 思考过程 UI（Mock） | CHA-10 |
| 4 | [CHA-9](https://linear.app/picvideo/issue/CHA-9) | 模型选择器（Mock） | CHA-11 |
| 5 | [CHA-12](https://linear.app/picvideo/issue/CHA-12) | 设置与空状态 | CHA-9 |

### Phase 3

| # | Issue | 任务 | 阻塞 |
|---|-------|------|------|
| 1 | [CHA-16](https://linear.app/picvideo/issue/CHA-16) | 数据层 | CHA-12 |
| 2 | [CHA-13](https://linear.app/picvideo/issue/CHA-13) | LLM 适配器 | CHA-16 |
| 3 | [CHA-14](https://linear.app/picvideo/issue/CHA-14) | 对话服务 | CHA-13 |
| 4 | [CHA-17](https://linear.app/picvideo/issue/CHA-17) | 前端接入真实 API | CHA-14 |
| 5 | [CHA-15](https://linear.app/picvideo/issue/CHA-15) | 思考模式联调 | CHA-17 |

### Phase 4

| # | Issue | 任务 | 阻塞 |
|---|-------|------|------|
| 1 | [CHA-18](https://linear.app/picvideo/issue/CHA-18) | 后端双模式 API | CHA-15 |
| 2 | [CHA-19](https://linear.app/picvideo/issue/CHA-19) | 前端模式 UX | CHA-18 |
| 3 | [CHA-20](https://linear.app/picvideo/issue/CHA-20) | 错误与边界 | CHA-19 |
| 4 | [CHA-21](https://linear.app/picvideo/issue/CHA-21) | 文档与回归 | CHA-20 |

## 每步更新规则（开发时自动执行）

1. **开始某 Task**：将该 issue 设为 `In Progress`；若属于新 Phase，将 Phase 父议题也设为 `In Progress`。
2. **完成某 Task**：立即将该 issue 设为 `Done`；不要等整个 Phase 结束再批量改。
3. **Phase 全部 Task Done**：将 Phase 父议题设为 `Done`；`git commit` + `push` 到 `phase/N-*` 分支。
4. **卡住**：issue 设为 `Blocked`（或团队等价状态），并备注原因。

## 快捷口令

- `继续做 CHA-5` — 从当前任务继续
- `CHA-5 做完了` — 标记完成并推进 CHA-6
- `同步 Linear` — 按本文件与规划重对齐状态
