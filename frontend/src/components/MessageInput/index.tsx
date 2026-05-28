import { Input, Button, Space, Switch, Select, Tooltip } from 'antd';
import { SendOutlined, StopOutlined, SettingOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { useChatStore } from '../../stores/chatStore';
import { useSettingsStore } from '../../stores/settingsStore';
import './index.css';

const { TextArea } = Input;

interface MessageInputProps {
  onOpenSettings?: () => void;
}

export default function MessageInput({ onOpenSettings }: MessageInputProps) {
  const [inputValue, setInputValue] = useState('');
  const { sendMessage, isStreaming, stopGeneration } = useChatStore();
  const { llmModel, thinking, setLLMModel, setThinking } = useSettingsStore();

  const isPro = llmModel.includes('pro');

  const handleSend = () => {
    if (inputValue.trim() && !isStreaming) {
      sendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleModelChange = (value: string) => {
    setLLMModel(value);
    if (value.includes('flash')) {
      setThinking(false);
    }
  };

  return (
    <div className="message-input">
      <div className="input-options">
        <Space>
          <Select
            value={llmModel}
            onChange={handleModelChange}
            style={{ width: 200 }}
            options={[
              { value: 'deepseek-v4-flash', label: 'DeepSeek-V4 Flash (对话)' },
              { value: 'deepseek-v4-pro', label: 'DeepSeek-V4 Pro (推理)' },
            ]}
            size="small"
          />
          {isPro && (
            <Tooltip title="开启思考过程展示">
              <Space size="small">
                <span className="thinking-label">思考</span>
                <Switch
                  checked={thinking}
                  onChange={setThinking}
                  size="small"
                />
              </Space>
            </Tooltip>
          )}
        </Space>
        {onOpenSettings && (
          <Button
            type="text"
            icon={<SettingOutlined />}
            onClick={onOpenSettings}
            size="small"
          />
        )}
      </div>
      <div className="input-row">
        <TextArea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入消息，Shift+Enter 换行..."
          autoSize={{ minRows: 1, maxRows: 6 }}
          disabled={isStreaming}
        />
        {isStreaming ? (
          <Button
            type="primary"
            danger
            icon={<StopOutlined />}
            onClick={stopGeneration}
          >
            停止
          </Button>
        ) : (
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            发送
          </Button>
        )}
      </div>
    </div>
  );
}
