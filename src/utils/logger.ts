import winston from 'winston';

const level = process.env.LOG_LEVEL || 'debug';
const isProduction = process.env.NODE_ENV === 'production';

export const logger = winston.createLogger({
  level,
  format: isProduction
    ? winston.format.combine(winston.format.timestamp(), winston.format.json())
    : winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp({ format: 'HH:mm:ss' }),
        winston.format.printf(({ timestamp, level, message, ...meta }) => {
          const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
          return `${timestamp} ${level}: ${message}${metaStr}`;
        }),
      ),
  transports: [new winston.transports.Console()],
});
