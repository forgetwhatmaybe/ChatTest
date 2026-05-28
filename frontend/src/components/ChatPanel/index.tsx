import { useEffect, useRef } from 'react';
import { Empty, Spin } from 'antd';
import { MessageOutlined } from '@ant-design/icons';
import { useChatStore } from '../../stores/chatStore';
import { useSessionStore } from '../../stores/sessionStore';
import MessageBubble from '../MessageBubble';
import './index.css';

export default function ChatPanel() {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, isStreaming, streamingContent, streamingReasoning } = useChatStore();
  const { activeSessionId } = useSessionStore();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent, streamingReasoning]);

  const showWelcome = !activeSessionId || messages.length === 0;

  return (
    <div className="chat-panel">
      {showWelcome ? (
        <div className="welcome-container">
          <Empty
            image={<MessageOutlined style={{ fontSize: 64, color: '#1677ff' }} />}
            imageStyle={{ height: 80 }}
            description={
              <div className="welcome-text">
                <h2>欢迎使用 Chat2</h2>
                <p>选择一个对话或创建新对话开始聊天</p>
                <div className="welcome-tips">
                  <div className="tip">
                    <span className="tip-icon">💬</span>
                    <span>对话模式 - 快速问答</span>
                  </div>
                  <div className="tip">
                    <span className="tip-icon">🧠</span>
                    <span>推理模式 - 深度思考</span>
                  </div>
                </div>
              </div>
            }
          />
        </div>
      ) : (
        <div className="messages-container">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isStreaming && streamingContent && (
            <MessageBubble
              message={{
                id: 'streaming',
                role: 'assistant',
                content: streamingContent,
                reasoning_content: streamingReasoning || undefined,
                created_at: new Date().toISOString(),
              }}
              isStreaming
            />
          )}
          {isStreaming && !streamingContent && (
            <div className="loading-indicator">
              <Spin size="small" />
              <span>思考中...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      )}
    </div>
  );
}
