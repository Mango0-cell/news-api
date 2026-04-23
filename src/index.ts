import { createApp } from './app';
import { config } from './config/env';
import { logger } from './utils/logger';

const app = createApp();

app.listen(config.PORT, () => {
  logger.info(`🚀 News API server running on port ${config.PORT}`);
  logger.info(`📚 Swagger docs available at http://localhost:${config.PORT}/api/`);
  logger.info(`🌍 Environment: ${config.NODE_ENV}`);
});
