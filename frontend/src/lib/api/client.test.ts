import type { AxiosAdapter, InternalAxiosRequestConfig } from 'axios';
import { AxiosError } from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { client, setSessionExpiredHandler } from './client';

let calls: string[];
let accessValid: boolean;
let refreshStatus: number;
const expired = vi.fn();

const reply = (config: InternalAxiosRequestConfig, status: number) => {
  const response = {
    config,
    status,
    statusText: '',
    headers: {},
    data: { code: status === 200 ? 'OK' : 'ERR', message: 'm', data: null },
  };
  if (status === 200) return response;
  throw new AxiosError('x', undefined, config, null, response);
};

const adapter: AxiosAdapter = async (config) => {
  calls.push(config.url!);
  await new Promise((r) => setTimeout(r, 5));
  if (config.url === '/auth/refresh') {
    if (refreshStatus === 0) throw new AxiosError('mất mạng', undefined, config);
    accessValid = refreshStatus === 200;
    return reply(config, refreshStatus);
  }
  return reply(config, accessValid ? 200 : 401);
};

describe('tự refresh khi gặp 401', () => {
  beforeEach(() => {
    calls = [];
    accessValid = false;
    refreshStatus = 200;
    expired.mockReset();
    setSessionExpiredHandler(expired);
    client.defaults.adapter = adapter;
  });
  const refreshCount = () => calls.filter((u) => u === '/auth/refresh').length;

  it('nhiều request cùng gặp 401 chỉ refresh một lần rồi gửi lại', async () => {
    await Promise.all([client.get('/a'), client.get('/b'), client.get('/c')]);
    expect(refreshCount()).toBe(1);
    expect(expired).not.toHaveBeenCalled();
  });

  it('refresh trả 401 thì báo hết phiên', async () => {
    refreshStatus = 401;
    await expect(client.get('/a')).rejects.toMatchObject({ status: 401 });
    expect(expired).toHaveBeenCalledOnce();
  });

  it('mất mạng khi refresh thì KHÔNG đăng xuất', async () => {
    refreshStatus = 0;
    await expect(client.get('/a')).rejects.toBeDefined();
    expect(expired).not.toHaveBeenCalled();
  });

  it('401 của chính endpoint đăng nhập không kích hoạt refresh', async () => {
    await expect(client.post('/auth/login')).rejects.toMatchObject({ status: 401 });
    expect(refreshCount()).toBe(0);
  });
});
