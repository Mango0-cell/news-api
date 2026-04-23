import { Request, Response, NextFunction } from 'express';
import * as healthService from '../services/health.service';

export const checkHealth = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const health = await healthService.checkHealth();
    const statusCode = health.status === 'healthy' ? 200 : 503;
    res.status(statusCode).json({ success: health.status === 'healthy', data: health });
  } catch (error) {
    next(error);
  }
};
