import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mockEREventsResponse } from '../../helpers/fixtures/breakingEvents.fixture';

vi.mock('../../../src/services/eventRegistry.service', () => ({
  erClient: {
    get: vi.fn(),
    ping: vi.fn(),
  },
}));

import { erClient } from '../../../src/services/eventRegistry.service';
import * as breakingEventsService from '../../../src/services/breakingEvents.service';

const mockGet = vi.mocked(erClient.get);

describe('breakingEvents.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should map parameters correctly', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    await breakingEventsService.listBreakingEvents({ language: 'en', page: 1, pageSize: 10 });
    expect(mockGet).toHaveBeenCalledWith('/event/getEvents', expect.objectContaining({
      resultType: 'events',
      eventsPage: 1,
      eventsCount: 10,
      lang: 'eng',
      eventsSortBy: 'date',
    }));
  });

  it('should map category to categoryUri', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    await breakingEventsService.listBreakingEvents({ language: 'en', category: 'politics', page: 1, pageSize: 10 });
    expect(mockGet).toHaveBeenCalledWith('/event/getEvents', expect.objectContaining({
      categoryUri: 'news/Politics',
    }));
  });

  it('should map region to locationUri', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    await breakingEventsService.listBreakingEvents({ language: 'en', region: 'US', page: 1, pageSize: 10 });
    expect(mockGet).toHaveBeenCalledWith('/event/getEvents', expect.objectContaining({
      locationUri: 'US',
    }));
  });

  it('should transform ER events to BreakingEvent type', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    const result = await breakingEventsService.listBreakingEvents({ language: 'en', page: 1, pageSize: 10 });
    expect(result.events).toHaveLength(2);
    expect(result.events[0]).toEqual(expect.objectContaining({
      id: 'event-1',
      title: 'Major Earthquake in Japan',
      location: 'Japan',
      articleCount: 200,
    }));
  });

  it('should handle null location', async () => {
    mockGet.mockResolvedValue(mockEREventsResponse);
    const result = await breakingEventsService.listBreakingEvents({ language: 'en', page: 1, pageSize: 10 });
    expect(result.events[1].location).toBeNull();
  });
});
