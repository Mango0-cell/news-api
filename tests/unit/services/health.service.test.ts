import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../../../src/services/eventRegistry.service', () => ({
  erClient: {
    get: vi.fn(),
    ping: vi.fn(),
  },
}));

import { erClient } from '../../../src/services/eventRegistry.service';
import * as healthService from '../../../src/services/health.service';

const mockPing = vi.mocked(erClient.ping);

describe('health.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return healthy when ER responds', async () => {
    mockPing.mockResolvedValue({ ok: true, responseTimeMs: 142 });
    const result = await healthService.checkHealth();
    expect(result.status).toBe('healthy');
    expect(result.services.eventRegistry.status).toBe('connected');
    expect(result.services.eventRegistry.responseTimeMs).toBe(142);
    expect(result.timestamp).toBeDefined();
    expect(result.uptime).toBeGreaterThanOrEqual(0);
  });

  it('should return degraded when ER is down', async () => {
    mockPing.mockResolvedValue({ ok: false, responseTimeMs: 5000 });
    const result = await healthService.checkHealth();
    expect(result.status).toBe('degraded');
    expect(result.services.eventRegistry.status).toBe('disconnected');
  });
});
