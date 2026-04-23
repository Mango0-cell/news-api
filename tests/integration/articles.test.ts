import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import { mockERArticlesResponse, mockEREmptyResponse } from '../helpers/fixtures/articles.fixture';
import { mockERArticleDetailResponse } from '../helpers/fixtures/articleDetail.fixture';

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

describe('GET /api/articles', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return paginated list', async () => {
    mockGet.mockResolvedValue(mockERArticlesResponse);
    const res = await request(app).get('/api/articles');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.pagination).toBeDefined();
    expect(res.body.pagination.page).toBeDefined();
    expect(res.body.pagination.pageSize).toBeDefined();
    expect(res.body.pagination.totalResults).toBeDefined();
  });

  it('should filter by query', async () => {
    mockGet.mockResolvedValue(mockERArticlesResponse);
    const res = await request(app).get('/api/articles?query=test');
    expect(res.status).toBe(200);
    expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({ keyword: 'test' }));
  });

  it('should filter by category', async () => {
    mockGet.mockResolvedValue(mockERArticlesResponse);
    const res = await request(app).get('/api/articles?category=technology');
    expect(res.status).toBe(200);
    expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({ categoryUri: 'news/Technology' }));
  });

  it('should use specified language', async () => {
    mockGet.mockResolvedValue(mockERArticlesResponse);
    const res = await request(app).get('/api/articles?language=es');
    expect(res.status).toBe(200);
    expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({ lang: 'spa' }));
  });

  it('should filter by date range', async () => {
    mockGet.mockResolvedValue(mockERArticlesResponse);
    const res = await request(app).get('/api/articles?fromDate=2024-01-01&toDate=2024-12-31');
    expect(res.status).toBe(200);
    expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({
      dateStart: '2024-01-01',
      dateEnd: '2024-12-31',
    }));
  });

  it('should handle pagination params', async () => {
    mockGet.mockResolvedValue(mockERArticlesResponse);
    const res = await request(app).get('/api/articles?page=2&pageSize=5');
    expect(res.status).toBe(200);
    expect(mockGet).toHaveBeenCalledWith('/article/getArticles', expect.objectContaining({
      articlesPage: 2,
      articlesCount: 5,
    }));
  });

  it('should return 400 for invalid category', async () => {
    const res = await request(app).get('/api/articles?category=invalid');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('should return 400 for malformed date', async () => {
    const res = await request(app).get('/api/articles?fromDate=2024-1-1');
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should not contain API key in response', async () => {
    mockGet.mockResolvedValue(mockERArticlesResponse);
    const res = await request(app).get('/api/articles');
    const body = JSON.stringify(res.body);
    expect(body).not.toContain('test-api-key');
  });
});

describe('GET /api/articles/:id', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should return article details', async () => {
    mockGet.mockResolvedValue(mockERArticleDetailResponse);
    const res = await request(app).get('/api/articles/article-1');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.id).toBe('article-1');
    expect(res.body.data.title).toBe('AI Breakthrough in Healthcare');
  });

  it('should return 404 for non-existent article', async () => {
    mockGet.mockResolvedValue({});
    const res = await request(app).get('/api/articles/nonexistent');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('ARTICLE_NOT_FOUND');
  });
});
