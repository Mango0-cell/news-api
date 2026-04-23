import { EREventsResponse } from '../../../src/types/eventRegistry.types';

export const mockEREventsResponse: EREventsResponse = {
  events: {
    results: [
      {
        uri: 'event-1',
        title: { eng: 'Major Earthquake in Japan' },
        summary: { eng: 'A 7.2 magnitude earthquake struck the coast of Japan.' },
        date: '2026-03-15',
        location: {
          type: 'country',
          label: { eng: 'Japan' },
          country: { eng: 'Japan' },
        },
        concepts: [
          { uri: 'concept-eq', type: 'wiki', score: 90, label: { eng: 'Earthquake' } },
        ],
        categories: [{ uri: 'news/Environment', label: 'Environment', wgt: 80 }],
        articleCounts: { eng: 150, spa: 30, fra: 20 },
      },
      {
        uri: 'event-2',
        title: { eng: 'Global Tech Conference 2026' },
        summary: { eng: 'The annual global technology conference begins this week.' },
        date: '2026-03-14',
        location: null,
        concepts: [
          { uri: 'concept-tech', type: 'wiki', score: 85, label: { eng: 'Technology' } },
        ],
        categories: [{ uri: 'news/Technology', label: 'Technology', wgt: 90 }],
        articleCounts: { eng: 200 },
      },
    ],
    totalResults: 100,
    page: 1,
    count: 10,
    pages: 10,
  },
};
