import { Request, Response, NextFunction } from 'express';
import * as breakingEventsService from '../services/breakingEvents.service';

export const listBreakingEvents = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { language, region, category, page, pageSize } = req.query as Record<string, string>;
    const result = await breakingEventsService.listBreakingEvents({
      language: language || 'en',
      region,
      category,
      page: Number(page) || 1,
      pageSize: Number(pageSize) || 10,
    });
    res.json({
      success: true,
      data: result.events,
      pagination: {
        page: result.page,
        pageSize: result.pageSize,
        totalResults: result.totalResults,
      },
    });
  } catch (error) {
    next(error);
  }
};
