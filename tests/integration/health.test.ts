import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';

vi.mock('../../src/services/eventRegistry.service', () => ({
  erClient: {
    get: vi.fn(),
    ping: vi.fn(),
  },
}));

import { erClient } from '../../src/services/eventRegistry.service';
import { createApp } from '../../src/app';

const mockPing = vi.mocked(erClient.ping);
const app = createApp();

describe('GET /api/health', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return 200 when ER is up', async () => {
    mockPing.mockResolvedValue({ ok: true, responseTimeMs: 142 });
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('healthy');
    expect(res.body.data.services.eventRegistry.status).toBe('connected');
    expect(res.body.data.uptime).toBeGreaterThanOrEqual(0);
    expect(res.body.data.timestamp).toBeDefined();
  });

  it('should return 503 when ER is down', async () => {
    mockPing.mockResolvedValue({ ok: false, responseTimeMs: 5000 });
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
    expect(res.body.data.status).toBe('degraded');
    expect(res.body.data.services.eventRegistry.status).toBe('disconnected');
  });
});

describe('GET /api/nonexistent', () => {
  it('should return 404 for unmatched routes', async () => {
    const res = await request(app).get('/api/nonexistent');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});
