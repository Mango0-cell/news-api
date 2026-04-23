import { z } from 'zod';

const VALID_CATEGORIES = [
  'business', 'technology', 'sports', 'health',
  'science', 'entertainment', 'politics', 'environment',
] as const;

export const listArticlesSchema = z.object({
  query: z.object({
    query: z.string().min(1).optional(),
    category: z.enum(VALID_CATEGORIES).optional(),
    language: z.string().length(2).default('en'),
    page: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(10),
    fromDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD').optional(),
    toDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD').optional(),
  }),
});

export const articleDetailsSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Article ID is required'),
  }),
});
