import type { ChatRequest, SSEEvent, Message } from '../../types/chat';

const mockMessages: Record<string, Message[]> = {
  '1': [
    { id: 'msg-1', role: 'user', content: '什么是React Hooks？', created_at: '2024-01-01T10:00:00Z' },
    { id: 'msg-2', role: 'assistant', content: 'React Hooks 是 React 16.8 引入的新特性...\n\n```jsx\nfunction Example() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```\n\n主要Hooks包括：\n1. **useState** - 状态管理\n2. **useEffect** - 副作用处理\n3. **useContext** - 上下文消费', created_at: '2024-01-01T10:00:05Z' },
  ],
  '2': [
    { id: 'msg-3', role: 'user', content: '帮我写一个快速排序算法', created_at: '2024-01-02T09:00:00Z' },
    { id: 'msg-4', role: 'assistant', content: '好的，这是快速排序的Python实现：\n\n```python\ndef quicksort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    middle = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quicksort(left) + middle + quicksort(right)\n```\n\n时间复杂度：O(n log n) 平均，O(n²) 最坏', created_at: '2024-01-02T09:00:05Z' },
  ],
};

const MOCK_CONTENT = `你好！我是AI助手。下面回复你的问题：

### 关于你的问题

这里是一个代码示例：

\`\`\`python
def greet(name: str) -> str:
    """向用户打招呼"""
    return f"你好，{name}！欢迎使用ChatGPT对话系统。"

print(greet("用户"))
\`\`\`

**核心功能特性：**
- 🔄 多轮对话上下文
- 📝 Markdown 渲染
- 💡 代码语法高亮
- 🔍 历史记录搜索

> 这是一个引用块示例

| 功能 | 状态 |
|------|------|
| 对话 | ✅ |
| 搜索 | ✅ |
| RAG | ⏳ |`;

const MOCK_REASONING = `让我分析一下用户的问题...

1. 理解问题的核心意图
2. 查找相关知识储备
3. 组织逻辑清晰的回答结构
4. 确保代码示例正确可用

思考完成，开始回答：
`;

export async function mockSendMessage(req: ChatRequest): Promise<ReadableStream> {
  const isReasoner = req.model?.includes('pro') || req.thinking;

  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      const sendChunk = async (text: string, type: 'reasoning' | 'content') => {
        for (const ch of text) {
          const event: SSEEvent = { type, content: ch };
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
          if (Math.random() > 0.65) {
            await delay(Math.random() * 25 + 5);
          }
        }
      };

      await delay(400);

      if (isReasoner) {
        await sendChunk(MOCK_REASONING, 'reasoning');
        await delay(200);
      }

      await sendChunk(MOCK_CONTENT, 'content');

      const saved: SSEEvent = { type: 'saved', message_id: 'mock-msg-' + Date.now(), session_id: req.session_id || '1' };
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(saved)}\n\n`));

      const done: SSEEvent = { type: 'done' };
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(done)}\n\n`));
      controller.close();
    },
  });
}

export function mockGetSessionMessages(sessionId: string): Message[] {
  return mockMessages[sessionId] || [];
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
