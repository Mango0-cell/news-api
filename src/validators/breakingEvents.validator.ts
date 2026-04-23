import { z } from 'zod';

export const listBreakingEventsSchema = z.object({
  query: z.object({
    language: z.string().length(2).default('en'),
    region: z.string().optional(),
    category: z.string().optional(),
    page: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(50).default(10),
  }),
});
