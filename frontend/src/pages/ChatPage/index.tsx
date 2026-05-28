import { useEffect, useState } from 'react';
import { Drawer, Slider, InputNumber } from 'antd';
import SessionList from '../../components/SessionList';
import ChatPanel from '../../components/ChatPanel';
import MessageInput from '../../components/MessageInput';
import { useSessionStore } from '../../stores/sessionStore';
import { useSettingsStore } from '../../stores/settingsStore';
import './index.css';

export default function ChatPage() {
  const { loadSessions } = useSessionStore();
  const { temperature, maxTokens, setTemperature, setMaxTokens } = useSettingsStore();
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  return (
    <div className="chat-page">
      <div className="sidebar">
        <SessionList />
      </div>
      <div className="main-content">
        <ChatPanel />
        <MessageInput onOpenSettings={() => setSettingsOpen(true)} />
      </div>

      <Drawer
        title="设置"
        placement="right"
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        width={320}
      >
        <div className="settings-content">
          <div className="setting-item">
            <label>Temperature (创造性)</label>
            <Slider
              min={0}
              max={2}
              step={0.1}
              value={temperature}
              onChange={setTemperature}
            />
            <span className="setting-value">{temperature}</span>
          </div>

          <div className="setting-item">
            <label>Max Tokens (最大长度)</label>
            <InputNumber
              min={100}
              max={8192}
              step={100}
              value={maxTokens}
              onChange={(v) => setMaxTokens(v || 4096)}
              style={{ width: '100%' }}
            />
          </div>

          <div className="setting-info">
            <p>💡 设置会自动保存到本地</p>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
