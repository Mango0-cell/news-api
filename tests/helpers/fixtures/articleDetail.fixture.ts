import { ERArticleDetailResponse } from '../../../src/types/eventRegistry.types';

export const mockERArticleDetailResponse: ERArticleDetailResponse = {
  'article-1': {
    info: {
      uri: 'article-1',
      lang: 'eng',
      isDuplicate: false,
      date: '2026-03-15',
      time: '10:30:00',
      dateTime: '2026-03-15T10:30:00Z',
      dateTimePub: '2026-03-15T10:30:00Z',
      dataType: 'news',
      sim: 0.8,
      url: 'https://example.com/article-1',
      title: 'AI Breakthrough in Healthcare',
      body: 'Researchers have made a significant breakthrough in AI-powered diagnostics. The new system can detect diseases with 99% accuracy.',
      source: { uri: 'example.com', dataType: 'news', title: 'Example News' },
      authors: [{ uri: 'author-1', name: 'Jane Doe', type: 'author', isAgency: false }],
      image: 'https://example.com/image1.jpg',
      eventUri: 'event-1',
      sentiment: 0.6,
      wgt: 100,
      relevance: 1,
      concepts: [
        { uri: 'concept-ai', type: 'wiki', score: 95, label: { eng: 'Artificial Intelligence' } },
        { uri: 'concept-health', type: 'wiki', score: 80, label: { eng: 'Healthcare' } },
      ],
      categories: [
        { uri: 'news/Technology', label: 'Technology', wgt: 80 },
        { uri: 'news/Health', label: 'Health', wgt: 60 },
      ],
    },
  },
};
