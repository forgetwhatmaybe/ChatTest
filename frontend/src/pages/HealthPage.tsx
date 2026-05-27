import { useCallback, useEffect, useState } from 'react';
import { Alert, Button, Card, Descriptions, Space, Spin, Tag, Typography } from 'antd';
import { checkHealth, fetchProviders, type HealthResponse, type ProviderInfo } from '../api/health';

const { Title, Text } = Typography;

export default function HealthPage() {
  const [loading, setLoading] = useState(true);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [h, p] = await Promise.all([checkHealth(), fetchProviders()]);
      setHealth(h);
      setProviders(p.providers);
    } catch (e) {
      setHealth(null);
      setProviders([]);
      setError(e instanceof Error ? e.message : '无法连接后端');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const apiOk = health?.status === 'ok' && health?.db === 'ok';

  return (
    <div style={{ minHeight: '100vh', padding: 48, background: '#f5f5f5' }}>
      <Space direction="vertical" size="large" style={{ width: '100%', maxWidth: 720 }}>
        <div>
          <Title level={2} style={{ marginBottom: 8 }}>
            Chat2 — Phase 1 健康检查
          </Title>
          <Text type="secondary">验证前后端接口是否可用</Text>
        </div>

        {loading && (
          <Card>
            <Spin tip="正在检测后端…" />
          </Card>
        )}

        {!loading && error && (
          <Alert
            type="error"
            showIcon
            message="后端连接失败"
            description={error}
            action={
              <Button size="small" onClick={() => void refresh()}>
                重试
              </Button>
            }
          />
        )}

        {!loading && health && (
          <Card
            title="服务状态"
            extra={
              <Tag color={apiOk ? 'success' : 'warning'}>{apiOk ? '正常' : '异常'}</Tag>
            }
          >
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label="API status">{health.status}</Descriptions.Item>
              <Descriptions.Item label="数据库">{health.db}</Descriptions.Item>
              <Descriptions.Item label="版本">{health.version}</Descriptions.Item>
            </Descriptions>
          </Card>
        )}

        {!loading && providers.length > 0 && (
          <Card title="模型提供商">
            {providers.map((p) => (
              <Descriptions key={p.name} column={1} bordered size="small" style={{ marginBottom: 12 }}>
                <Descriptions.Item label="名称">{p.name}</Descriptions.Item>
                <Descriptions.Item label="API Key">
                  <Tag color={p.configured ? 'success' : 'default'}>
                    {p.configured ? '已配置' : '未配置'}
                  </Tag>
                </Descriptions.Item>
                <Descriptions.Item label="模型">{p.models.join(', ')}</Descriptions.Item>
              </Descriptions>
            ))}
          </Card>
        )}

        <Button type="primary" onClick={() => void refresh()} loading={loading}>
          重新检测
        </Button>
      </Space>
    </div>
  );
}
