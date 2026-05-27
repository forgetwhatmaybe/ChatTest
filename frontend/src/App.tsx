import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import HealthPage from './pages/HealthPage';

export default function App() {
  return (
    <ConfigProvider locale={zhCN} theme={{ token: { colorPrimary: '#1677ff' } }}>
      <HealthPage />
    </ConfigProvider>
  );
}
