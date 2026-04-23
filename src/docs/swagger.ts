export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'News REST API',
    version: '1.0.0',
    description: 'A secure REST API proxy for Event Registry / NewsAPI.ai',
  },
  servers: [{ url: '/api', description: 'API base path' }],
  paths: {
    '/articles': {
      get: {
        summary: 'List/search articles',
        tags: ['Articles'],
        parameters: [
          { name: 'query', in: 'query', schema: { type: 'string' }, description: 'Keyword search term', example: 'artificial intelligence' },
          { name: 'category', in: 'query', schema: { type: 'string', enum: ['business', 'technology', 'sports', 'health', 'science', 'entertainment', 'politics', 'environment'] }, description: 'News category' },
          { name: 'language', in: 'query', schema: { type: 'string', default: 'en' }, description: 'ISO 639-1 language code' },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1, minimum: 1 }, description: 'Page number' },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', default: 10, minimum: 1, maximum: 100 }, description: 'Articles per page' },
          { name: 'fromDate', in: 'query', schema: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$' }, description: 'Start date (YYYY-MM-DD)', example: '2026-01-01' },
          { name: 'toDate', in: 'query', schema: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$' }, description: 'End date (YYYY-MM-DD)', example: '2026-03-31' },
        ],
        responses: {
          200: {
            description: 'Paginated list of articles',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ArticleListResponse' } } },
          },
          400: { description: 'Validation error', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/articles/{id}': {
      get: {
        summary: 'Get article details',
        tags: ['Articles'],
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' }, description: 'Article URI from Event Registry' }],
        responses: {
          200: { description: 'Article details', content: { 'application/json': { schema: { $ref: '#/components/schemas/ArticleDetailResponse' } } } },
          404: { description: 'Article not found', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/breaking-events': {
      get: {
        summary: 'List breaking/featured events',
        tags: ['Breaking Events'],
        parameters: [
          { name: 'language', in: 'query', schema: { type: 'string', default: 'en' }, description: 'ISO 639-1 language code' },
          { name: 'region', in: 'query', schema: { type: 'string' }, description: 'Geographic region' },
          { name: 'category', in: 'query', schema: { type: 'string' }, description: 'Event category' },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1, minimum: 1 }, description: 'Page number' },
          { name: 'pageSize', in: 'query', schema: { type: 'integer', default: 10, minimum: 1, maximum: 50 }, description: 'Events per page' },
        ],
        responses: {
          200: { description: 'Paginated list of events', content: { 'application/json': { schema: { $ref: '#/components/schemas/EventListResponse' } } } },
          400: { description: 'Validation error', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
    '/health': {
      get: {
        summary: 'Health check',
        tags: ['Health'],
        responses: {
          200: { description: 'API is healthy', content: { 'application/json': { schema: { $ref: '#/components/schemas/HealthResponse' } } } },
          503: { description: 'API is degraded', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
        },
      },
    },
  },
  components: {
    schemas: {
      Article: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          body: { type: 'string' },
          url: { type: 'string' },
          image: { type: 'string', nullable: true },
          publishedAt: { type: 'string' },
          language: { type: 'string' },
          sentiment: { type: 'number', nullable: true },
          source: { type: 'object', properties: { name: { type: 'string' }, uri: { type: 'string' } } },
          authors: { type: 'array', items: { type: 'string' } },
          categories: { type: 'array', items: { type: 'string' } },
          concepts: { type: 'array', items: { type: 'string' } },
        },
      },
      BreakingEvent: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          summary: { type: 'string' },
          date: { type: 'string' },
          location: { type: 'string', nullable: true },
          articleCount: { type: 'integer' },
          categories: { type: 'array', items: { type: 'string' } },
          concepts: { type: 'array', items: { type: 'string' } },
        },
      },
      PaginationMeta: {
        type: 'object',
        properties: {
          page: { type: 'integer' },
          pageSize: { type: 'integer' },
          totalResults: { type: 'integer' },
        },
      },
      ArticleListResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          data: { type: 'array', items: { $ref: '#/components/schemas/Article' } },
          pagination: { $ref: '#/components/schemas/PaginationMeta' },
        },
      },
      ArticleDetailResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          data: { $ref: '#/components/schemas/Article' },
        },
      },
      EventListResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          data: { type: 'array', items: { $ref: '#/components/schemas/BreakingEvent' } },
          pagination: { $ref: '#/components/schemas/PaginationMeta' },
        },
      },
      HealthResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean' },
          data: {
            type: 'object',
            properties: {
              status: { type: 'string', enum: ['healthy', 'degraded'] },
              uptime: { type: 'integer' },
              timestamp: { type: 'string' },
              services: {
                type: 'object',
                properties: {
                  eventRegistry: {
                    type: 'object',
                    properties: {
                      status: { type: 'string', enum: ['connected', 'disconnected'] },
                      responseTimeMs: { type: 'integer' },
                    },
                  },
                },
              },
            },
          },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          error: {
            type: 'object',
            properties: {
              status: { type: 'integer' },
              message: { type: 'string' },
              code: { type: 'string' },
            },
          },
        },
      },
    },
  },
};
