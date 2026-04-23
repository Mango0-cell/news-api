import axios, { AxiosInstance, AxiosError } from 'axios';
import { config } from '../config/env';
import { logger } from '../utils/logger';
import { AppError } from '../utils/AppError';

class EventRegistryClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: config.EVENT_REGISTRY_BASE_URL,
      timeout: 15000,
      headers: { 'Content-Type': 'application/json' },
    });

    this.client.interceptors.request.use((req) => {
      req.params = { ...req.params, apiKey: config.EVENT_REGISTRY_API_KEY };
      logger.debug(`ER Request: ${req.method?.toUpperCase()} ${req.url}`);
      return req;
    });

    this.client.interceptors.response.use(
      (res) => {
        logger.debug(`ER Response: ${res.status} from ${res.config.url}`);
        return res;
      },
      (error: AxiosError) => {
        const status = error.response?.status || 502;
        logger.error(`ER Error: ${status} - ${error.message}`);
        throw new AppError(
          status >= 500 ? 502 : status,
          'Event Registry service error',
          'UPSTREAM_ERROR',
        );
      },
    );
  }

  async get<T>(endpoint: string, params: Record<string, unknown> = {}): Promise<T> {
    const response = await this.client.get<T>(endpoint, { params });
    return response.data;
  }

  async ping(): Promise<{ ok: boolean; responseTimeMs: number }> {
    const start = Date.now();
    try {
      await this.client.get('/article/getArticles', {
        params: { resultType: 'articles', articlesCount: 1, keyword: 'test' },
        timeout: 5000,
      });
      return { ok: true, responseTimeMs: Date.now() - start };
    } catch {
      return { ok: false, responseTimeMs: Date.now() - start };
    }
  }
}

export const erClient = new EventRegistryClient();
