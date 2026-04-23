import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mockERArticlesResponse, mockEREmptyResponse } from '../../helpers/fixtures/articles.fixture';
import { mockERArticleDetailResponse } from '../../helpers/fixtures/articleDetail.fixture';

vi.mock('../../../src/services/eventRegistry.service', () => ({
  erClient: {
    get: vi.fn(),
    ping: vi.fn(),
  },
}));

import { erClient } from '../../../src/services/eventRegistry.service';
import * as articlesService from '../../../src/services/articles.service';

const mockGet = vi.mocked(erClient.get);

describe('articles.service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('listArticles', () => {
    it('should map query to keyword', async () => {
      mockGet.mockResolvedValue(mockERArticlesResponse);
      await articlesService.listArticles({ query: 'test', language: 'en', page: 1, pageSize: 10 });
      expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({ keyword: 'test' }));
    });

    it('should map category to categoryUri', async () => {
      mockGet.mockResolvedValue(mockERArticlesResponse);
      await articlesService.listArticles({ category: 'technology', language: 'en', page: 1, pageSize: 10 });
      expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({ categoryUri: 'news/Technology' }));
    });

    it('should map language ISO 639-1 to ISO 639-3', async () => {
      mockGet.mockResolvedValue(mockERArticlesResponse);
      await articlesService.listArticles({ language: 'es', page: 1, pageSize: 10 });
      expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({ lang: 'spa' }));
    });

    it('should map page and pageSize', async () => {
      mockGet.mockResolvedValue(mockERArticlesResponse);
      await articlesService.listArticles({ language: 'en', page: 2, pageSize: 5 });
      expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({
        articlesPage: 2,
        articlesCount: 5,
      }));
    });

    it('should map date params', async () => {
      mockGet.mockResolvedValue(mockERArticlesResponse);
      await articlesService.listArticles({ language: 'en', page: 1, pageSize: 10, fromDate: '2024-01-01', toDate: '2024-12-31' });
      expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({
        dateStart: '2024-01-01',
        dateEnd: '2024-12-31',
      }));
    });

    it('should transform ER response to Article type', async () => {
      mockGet.mockResolvedValue(mockERArticlesResponse);
      const result = await articlesService.listArticles({ language: 'en', page: 1, pageSize: 10 });
      expect(result.articles).toHaveLength(3);
      expect(result.articles[0]).toEqual(expect.objectContaining({
        id: 'article-1',
        title: 'AI Breakthrough in Healthcare',
        url: 'https://example.com/article-1',
        source: { name: 'Example News', uri: 'example.com' },
        authors: ['Jane Doe'],
      }));
    });

    it('should return empty array for no results', async () => {
      mockGet.mockResolvedValue(mockEREmptyResponse);
      const result = await articlesService.listArticles({ language: 'en', page: 1, pageSize: 10 });
      expect(result.articles).toHaveLength(0);
      expect(result.totalResults).toBe(0);
    });

    it('should always send resultType and articleBodyLen', async () => {
      mockGet.mockResolvedValue(mockERArticlesResponse);
      await articlesService.listArticles({ language: 'en', page: 1, pageSize: 10 });
      expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({
        resultType: 'articles',
        articleBodyLen: -1,
      }));
    });
  });

  describe('getArticleDetails', () => {
    it('should return transformed article for valid ID', async () => {
      mockGet.mockResolvedValue(mockERArticleDetailResponse);
      const result = await articlesService.getArticleDetails('article-1');
      expect(result).not.toBeNull();
      expect(result?.id).toBe('article-1');
      expect(result?.title).toBe('AI Breakthrough in Healthcare');
      expect(result?.concepts).toContain('Artificial Intelligence');
    });

    it('should return null for non-existent ID', async () => {
      mockGet.mockResolvedValue({});
      const result = await articlesService.getArticleDetails('nonexistent');
      expect(result).toBeNull();
    });
  });
});
