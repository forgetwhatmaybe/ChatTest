import { List, Button, Dropdown, Input, Modal } from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  PushpinOutlined,
  PushpinFilled,
  EllipsisOutlined,
} from '@ant-design/icons';
import { useState } from 'react';
import { useSessionStore } from '../../stores/sessionStore';
import { useChatStore } from '../../stores/chatStore';
import type { Session } from '../../types/chat';
import './index.css';

export default function SessionList() {
  const { sessions, activeSessionId, createSession, switchSession, deleteSession, renameSession, togglePin } = useSessionStore();
  const { loadMessages, clearMessages } = useChatStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');

  const handleCreate = () => {
    const session = createSession();
    switchSession(session.id);
    clearMessages();
  };

  const handleSwitch = (session: Session) => {
    switchSession(session.id);
    loadMessages(session.id);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    Modal.confirm({
      title: '确认删除',
      content: '删除后将无法恢复，确认删除此对话？',
      onOk: () => {
        deleteSession(id);
        if (activeSessionId === id) {
          clearMessages();
        }
      },
    });
  };

  const handleRename = (e: React.MouseEvent, session: Session) => {
    e.stopPropagation();
    setEditingId(session.id);
    setEditTitle(session.title);
  };

  const handleRenameConfirm = (id: string) => {
    if (editTitle.trim()) {
      renameSession(id, editTitle.trim());
    }
    setEditingId(null);
  };

  const handleTogglePin = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    togglePin(id);
  };

  const sortedSessions = [...sessions].sort((a, b) => {
    if (a.is_pinned && !b.is_pinned) return -1;
    if (!a.is_pinned && b.is_pinned) return 1;
    return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
  });

  return (
    <div className="session-list">
      <div className="session-header">
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreate}
          block
        >
          新对话
        </Button>
      </div>
      <List
        className="session-items"
        dataSource={sortedSessions}
        renderItem={(session) => (
          <List.Item
            className={`session-item ${session.id === activeSessionId ? 'active' : ''}`}
            onClick={() => handleSwitch(session)}
            actions={[
              <Dropdown
                key="menu"
                menu={{
                  items: [
                    {
                      key: 'rename',
                      icon: <EditOutlined />,
                      label: '重命名',
                      onClick: (e) => {
                        e.domEvent.stopPropagation();
                        handleRename(e.domEvent as any, session);
                      },
                    },
                    {
                      key: 'pin',
                      icon: session.is_pinned ? <PushpinFilled /> : <PushpinOutlined />,
                      label: session.is_pinned ? '取消置顶' : '置顶',
                      onClick: (e) => {
                        e.domEvent.stopPropagation();
                        handleTogglePin(e.domEvent as any, session.id);
                      },
                    },
                    {
                      key: 'delete',
                      icon: <DeleteOutlined />,
                      label: '删除',
                      danger: true,
                      onClick: (e) => {
                        e.domEvent.stopPropagation();
                        handleDelete(e.domEvent as any, session.id);
                      },
                    },
                  ],
                }}
                trigger={['click']}
              >
                <Button
                  type="text"
                  size="small"
                  icon={<EllipsisOutlined />}
                  onClick={(e) => e.stopPropagation()}
                />
              </Dropdown>,
            ]}
          >
            <div className="session-title">
              {session.is_pinned && <PushpinFilled className="pin-icon" />}
              {editingId === session.id ? (
                <Input
                  size="small"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onPressEnter={() => handleRenameConfirm(session.id)}
                  onBlur={() => handleRenameConfirm(session.id)}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                />
              ) : (
                <span>{session.title}</span>
              )}
            </div>
          </List.Item>
        )}
      />
    </div>
  );
}
