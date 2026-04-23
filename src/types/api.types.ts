export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  pagination?: PaginationMeta;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    status: number;
    message: string;
    code: string;
  };
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalResults: number;
}

export interface HealthStatus {
  status: 'healthy' | 'degraded';
  uptime: number;
  timestamp: string;
  services: {
    eventRegistry: {
      status: 'connected' | 'disconnected';
      responseTimeMs: number;
    };
  };
}

export interface Article {
  id: string;
  title: string;
  body: string;
  url: string;
  image: string | null;
  publishedAt: string;
  language: string;
  sentiment: number | null;
  source: {
    name: string;
    uri: string;
  };
  authors: string[];
  categories?: string[];
  concepts?: string[];
}

export interface BreakingEvent {
  id: string;
  title: string;
  summary: string;
  date: string;
  location: string | null;
  articleCount: number;
  categories: string[];
  concepts: string[];
}
