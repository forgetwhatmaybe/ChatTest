export interface Session {
  id: string;
  title: string;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
  message_count?: number;
}

export interface Reference {
  source: string;
  text: string;
  score?: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  reasoning_content?: string;
  references?: Reference[];
  created_at: string;
}

export interface ChatRequest {
  session_id?: string | null;
  message: string;
  provider?: string;
  model?: string;
  temperature?: number;
  max_tokens?: number;
  thinking?: boolean;
}

export interface SSEEvent {
  type: 'token' | 'reasoning' | 'content' | 'references' | 'done' | 'error' | 'saved';
  content?: string;
  message_id?: string;
  session_id?: string;
  chunks?: Reference[];
  message?: string;
}
