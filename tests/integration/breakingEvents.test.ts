import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import { mockEREventsResponse } from '../helpers/fixtures/breakingEvents.fixture';

vi.mock('../../src/services/eventRegistry.service', () => ({
  erClient: {
    get: vi.fn(),
    ping: vi.fn(),
  },
}));

import { erClient } from '../../src/services/eventRegistry.service';
import { createApp } from '../../src/app';

const mockGet = vi.mocked(erClient.get);
const app = createApp();

describe('GET /api/breaking-events', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return paginated events', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    const res = await request(app).get('/api/breaking-events');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.pagination).toBeDefined();
  });

  it('should filter by category', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    const res = await request(app).get('/api/breaking-events?category=politics');
    expect(res.status).toBe(200);
    expect(mockGet).toHaveBeenCalledWith('/event/getEvents', expect.objectContaining({
      categoryUri: 'news/Politics',
    }));
  });

  it('should filter by region', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    const res = await request(app).get('/api/breaking-events?region=US');
    expect(res.status).toBe(200);
    expect(mockGet).toHaveBeenCalledWith('/event/getEvents', expect.objectContaining({
      locationUri: 'US',
    }));
  });

  it('should not contain API key in response', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    const res = await request(app).get('/api/breaking-events');
    const body = JSON.stringify(res.body);
    expect(body).not.toContain('test-api-key');
  });
});
