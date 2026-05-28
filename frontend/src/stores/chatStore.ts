import { create } from 'zustand';
import type { Message, ChatRequest, SSEEvent } from '../types/chat';
import { mockSendMessage } from '../api/mock/chat';
import { useSettingsStore } from './settingsStore';
import { useSessionStore } from './sessionStore';

interface ChatStore {
  messages: Message[];
  isStreaming: boolean;
  streamingContent: string;
  streamingReasoning: string;
  error: string | null;
  abortController: AbortController | null;

  sendMessage: (content: string) => Promise<void>;
  loadMessages: (sessionId: string) => void;
  clearMessages: () => void;
  stopGeneration: () => void;
}

const MESSAGES_STORAGE_KEY = 'chat2-messages';

function loadMessagesFromStorage(sessionId: string): Message[] {
  try {
    const data = localStorage.getItem(`${MESSAGES_STORAGE_KEY}-${sessionId}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveMessagesToStorage(sessionId: string, messages: Message[]) {
  localStorage.setItem(`${MESSAGES_STORAGE_KEY}-${sessionId}`, JSON.stringify(messages));
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isStreaming: false,
  streamingContent: '',
  streamingReasoning: '',
  error: null,
  abortController: null,

  sendMessage: async (content: string) => {
    const { llmModel, thinking } = useSettingsStore.getState();
    const { activeSessionId, createSession } = useSessionStore.getState();

    let sessionId = activeSessionId;
    if (!sessionId) {
      const session = createSession(content.slice(0, 20));
      sessionId = session.id;
    }

    const userMsg: Message = {
      id: 'user-' + Date.now(),
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    };

    const currentMessages = get().messages;
    const newMessages = [...currentMessages, userMsg];
    saveMessagesToStorage(sessionId, newMessages);

    set({
      messages: newMessages,
      isStreaming: true,
      streamingContent: '',
      streamingReasoning: '',
      error: null,
    });

    const abortController = new AbortController();
    set({ abortController });

    try {
      const req: ChatRequest = {
        session_id: sessionId,
        message: content,
        model: llmModel,
        thinking,
      };

      const stream = await mockSendMessage(req);
      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      let fullContent = '';
      let fullReasoning = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const event: SSEEvent = JSON.parse(line.slice(6));

            if (event.type === 'reasoning' && event.content) {
              fullReasoning += event.content;
              set({ streamingReasoning: fullReasoning });
            } else if (event.type === 'content' && event.content) {
              fullContent += event.content;
              set({ streamingContent: fullContent });
            } else if (event.type === 'saved') {
              // session saved event
            } else if (event.type === 'done') {
              const assistantMsg: Message = {
                id: event.message_id || 'msg-' + Date.now(),
                role: 'assistant',
                content: fullContent,
                reasoning_content: fullReasoning || undefined,
                created_at: new Date().toISOString(),
              };
              const updatedMessages = [...get().messages, assistantMsg];
              saveMessagesToStorage(sessionId!, updatedMessages);
              set({
                messages: updatedMessages,
                isStreaming: false,
                streamingContent: '',
                streamingReasoning: '',
                abortController: null,
              });
            } else if (event.type === 'error') {
              set({
                isStreaming: false,
                streamingContent: '',
                streamingReasoning: '',
                error: event.message || '未知错误',
                abortController: null,
              });
            }
          } catch {
            // ignore parse errors
          }
        }
      }
    } catch (err: any) {
      console.error('[ChatStore] Error:', err);
      set({
        isStreaming: false,
        streamingContent: '',
        streamingReasoning: '',
        error: err?.message || '发送失败',
        abortController: null,
      });
    }
  },

  loadMessages: (sessionId: string) => {
    const messages = loadMessagesFromStorage(sessionId);
    set({ messages, error: null });
  },

  clearMessages: () => {
    set({ messages: [], streamingContent: '', streamingReasoning: '', error: null });
  },

  stopGeneration: () => {
    const { abortController, streamingContent, streamingReasoning, messages } = get();
    if (abortController) {
      abortController.abort();
    }

    if (streamingContent || streamingReasoning) {
      const assistantMsg: Message = {
        id: 'msg-' + Date.now(),
        role: 'assistant',
        content: streamingContent || '(已停止)',
        reasoning_content: streamingReasoning || undefined,
        created_at: new Date().toISOString(),
      };
      const updatedMessages = [...messages, assistantMsg];
      const { activeSessionId } = useSessionStore.getState();
      if (activeSessionId) {
        saveMessagesToStorage(activeSessionId, updatedMessages);
      }
      set({
        messages: updatedMessages,
        isStreaming: false,
        streamingContent: '',
        streamingReasoning: '',
        abortController: null,
      });
    } else {
      set({
        isStreaming: false,
        streamingContent: '',
        streamingReasoning: '',
        abortController: null,
      });
    }
  },
}));
