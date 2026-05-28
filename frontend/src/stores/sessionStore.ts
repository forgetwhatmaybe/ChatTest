import { create } from 'zustand';
import type { Session } from '../types/chat';

interface SessionStore {
  sessions: Session[];
  activeSessionId: string | null;

  loadSessions: () => void;
  createSession: (title?: string) => Session;
  switchSession: (id: string) => void;
  deleteSession: (id: string) => void;
  renameSession: (id: string, title: string) => void;
  togglePin: (id: string) => void;
}

const STORAGE_KEY = 'chat2-sessions';

function loadFromStorage(): Session[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveToStorage(sessions: Session[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export const useSessionStore = create<SessionStore>((set, get) => ({
  sessions: [],
  activeSessionId: null,

  loadSessions: () => {
    const sessions = loadFromStorage();
    set({ sessions });
  },

  createSession: (title) => {
    const session: Session = {
      id: 'session-' + Date.now(),
      title: title || '新对话',
      is_pinned: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    const sessions = [session, ...get().sessions];
    saveToStorage(sessions);
    set({ sessions, activeSessionId: session.id });
    return session;
  },

  switchSession: (id) => {
    set({ activeSessionId: id });
  },

  deleteSession: (id) => {
    const sessions = get().sessions.filter((s) => s.id !== id);
    const activeSessionId = get().activeSessionId === id ? (sessions[0]?.id || null) : get().activeSessionId;
    saveToStorage(sessions);
    set({ sessions, activeSessionId });
  },

  renameSession: (id, title) => {
    const sessions = get().sessions.map((s) =>
      s.id === id ? { ...s, title, updated_at: new Date().toISOString() } : s
    );
    saveToStorage(sessions);
    set({ sessions });
  },

  togglePin: (id) => {
    const sessions = get().sessions.map((s) =>
      s.id === id ? { ...s, is_pinned: !s.is_pinned } : s
    );
    saveToStorage(sessions);
    set({ sessions });
  },
}));
