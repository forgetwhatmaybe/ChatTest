# Chat2 — 类 ChatGPT 对话系统

单人本地使用，DeepSeek API，分 Phase 交付。

## Phase 1：健康检查（当前）

### 环境要求

- Python 3.11+
- Node.js 18+

### 后端启动

```bash
cd backend
copy .env.example .env
# 编辑 .env 填入 DEEPSEEK_API_KEY（Phase 1 可选）
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 前端启动

```bash
cd frontend
npm install
npm run dev
```

浏览器打开 http://localhost:5173 ，应看到绿色「正常」状态。

### 接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/health` | 健康检查（含 DB ping） |
| GET | `/api/health` | 同上（供前端代理） |
| GET | `/api/providers` | DeepSeek 是否已配置 Key |

## Linear

任务跟踪见 [docs/linear-sync.md](docs/linear-sync.md)，团队 **CHA**。
