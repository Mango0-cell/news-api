import { vi } from 'vitest';

vi.mock('../../src/config/env', () => ({
  config: {
    EVENT_REGISTRY_API_KEY: 'test-api-key',
    EVENT_REGISTRY_BASE_URL: 'https://eventregistry.org/api/v1',
    PORT: 3000,
    NODE_ENV: 'test',
    CORS_ORIGIN: '*',
    RATE_LIMIT_WINDOW_MS: 900000,
    RATE_LIMIT_MAX: 1000,
    LOG_LEVEL: 'silent',
  },
}));

vi.mock('../../src/utils/logger', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
    debug: vi.fn(),
  },
}));
