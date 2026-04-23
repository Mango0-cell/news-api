import { describe, it, expect } from 'vitest';
import { listBreakingEventsSchema } from '../../../src/validators/breakingEvents.validator';

describe('listBreakingEventsSchema', () => {
  it('should pass with valid params', () => {
    const result = listBreakingEventsSchema.safeParse({
      query: { language: 'en', page: '1', pageSize: '10' },
    });
    expect(result.success).toBe(true);
  });

  it('should apply defaults', () => {
    const result = listBreakingEventsSchema.safeParse({ query: {} });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.query.language).toBe('en');
      expect(result.data.query.page).toBe(1);
      expect(result.data.query.pageSize).toBe(10);
    }
  });

  it('should reject pageSize > 50', () => {
    const result = listBreakingEventsSchema.safeParse({
      query: { pageSize: '100' },
    });
    expect(result.success).toBe(false);
  });

  it('should accept optional region and category', () => {
    const result = listBreakingEventsSchema.safeParse({
      query: { region: 'US', category: 'politics' },
    });
    expect(result.success).toBe(true);
  });
});
