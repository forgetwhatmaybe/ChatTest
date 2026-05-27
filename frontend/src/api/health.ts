import axios from 'axios';

export interface HealthResponse {
  status: string;
  db: string;
  version: string;
}

export interface ProviderInfo {
  name: string;
  configured: boolean;
  base_url: string;
  models: string[];
}

export async function checkHealth(): Promise<HealthResponse> {
  const res = await axios.get<HealthResponse>('/api/health');
  return res.data;
}

export async function fetchProviders(): Promise<{ providers: ProviderInfo[] }> {
  const res = await axios.get<{ providers: ProviderInfo[] }>('/api/providers');
  return res.data;
}
