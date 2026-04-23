import { erClient } from './eventRegistry.service';
import { HealthStatus } from '../types/api.types';

const startTime = Date.now();

export const checkHealth = async (): Promise<HealthStatus> => {
  const pingResult = await erClient.ping();

  return {
    status: pingResult.ok ? 'healthy' : 'degraded',
    uptime: Math.floor((Date.now() - startTime) / 1000),
    timestamp: new Date().toISOString(),
    services: {
      eventRegistry: {
        status: pingResult.ok ? 'connected' : 'disconnected',
        responseTimeMs: pingResult.responseTimeMs,
      },
    },
  };
};
