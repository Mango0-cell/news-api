import morgan from 'morgan';
import { logger } from '../utils/logger';

const stream = {
  write: (message: string): void => {
    logger.info(message.trim());
  },
};

const isProduction = process.env.NODE_ENV === 'production';

export const requestLogger = morgan(isProduction ? 'combined' : 'dev', { stream });
