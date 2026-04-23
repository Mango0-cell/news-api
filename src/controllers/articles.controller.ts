import { Request, Response, NextFunction } from 'express';
import * as articlesService from '../services/articles.service';
import { AppError } from '../utils/AppError';

export const listArticles = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { query, category, language, page, pageSize, fromDate, toDate } = req.query as Record<string, string>;
    const result = await articlesService.listArticles({
      query,
      category,
      language: language || 'en',
      page: Number(page) || 1,
      pageSize: Number(pageSize) || 10,
      fromDate,
      toDate,
    });
    res.json({
      success: true,
      data: result.articles,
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

export const getArticleDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string;
    const article = await articlesService.getArticleDetails(id);
    if (!article) {
      throw new AppError(404, 'Article not found', 'ARTICLE_NOT_FOUND');
    }
    res.json({ success: true, data: article });
  } catch (error) {
    next(error);
  }
};
