import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsStore {
  theme: 'light' | 'dark';
  llmModel: string;
  thinking: boolean;
  temperature: number;
  maxTokens: number;

  setTheme: (theme: 'light' | 'dark') => void;
  setLLMModel: (model: string) => void;
  setThinking: (thinking: boolean) => void;
  setTemperature: (temp: number) => void;
  setMaxTokens: (tokens: number) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      theme: 'light',
      llmModel: 'deepseek-v4-flash',
      thinking: false,
      temperature: 0.7,
      maxTokens: 4096,

      setTheme: (theme) => set({ theme }),
      setLLMModel: (model) => set({ llmModel: model }),
      setThinking: (thinking) => set({ thinking }),
      setTemperature: (temperature) => set({ temperature }),
      setMaxTokens: (maxTokens) => set({ maxTokens }),
    }),
    { name: 'chat2-settings' }
  )
);
