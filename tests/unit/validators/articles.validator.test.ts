import { describe, it, expect } from 'vitest';
import { listArticlesSchema, articleDetailsSchema } from '../../../src/validators/articles.validator';

describe('listArticlesSchema', () => {
  it('should pass with valid params', () => {
    const result = listArticlesSchema.safeParse({
      query: { query: 'test', category: 'technology', language: 'en', page: '1', pageSize: '10' },
    });
    expect(result.success).toBe(true);
  });

  it('should apply defaults', () => {
    const result = listArticlesSchema.safeParse({ query: {} });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.query.language).toBe('en');
      expect(result.data.query.page).toBe(1);
      expect(result.data.query.pageSize).toBe(10);
    }
  });

  it('should reject invalid category', () => {
    const result = listArticlesSchema.safeParse({
      query: { category: 'invalid' },
    });
    expect(result.success).toBe(false);
  });

  it('should reject page < 1', () => {
    const result = listArticlesSchema.safeParse({
      query: { page: '0' },
    });
    expect(result.success).toBe(false);
  });

  it('should reject pageSize > 100', () => {
    const result = listArticlesSchema.safeParse({
      query: { pageSize: '200' },
    });
    expect(result.success).toBe(false);
  });

  it('should accept valid date format', () => {
    const result = listArticlesSchema.safeParse({
      query: { fromDate: '2024-01-01', toDate: '2024-12-31' },
    });
    expect(result.success).toBe(true);
  });

  it('should reject invalid date format', () => {
    const result = listArticlesSchema.safeParse({
      query: { fromDate: '2024-1-1' },
    });
    expect(result.success).toBe(false);
  });

  it('should reject language code that is not 2 chars', () => {
    const result = listArticlesSchema.safeParse({
      query: { language: 'eng' },
    });
    expect(result.success).toBe(false);
  });
});

describe('articleDetailsSchema', () => {
  it('should pass with valid id', () => {
    const result = articleDetailsSchema.safeParse({
      params: { id: 'article-123' },
    });
    expect(result.success).toBe(true);
  });

  it('should reject empty id', () => {
    const result = articleDetailsSchema.safeParse({
      params: { id: '' },
    });
    expect(result.success).toBe(false);
  });
});
