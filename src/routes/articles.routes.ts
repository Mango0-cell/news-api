import { Router } from 'express';
import { validate } from '../middleware/validate';
import { listArticlesSchema, articleDetailsSchema } from '../validators/articles.validator';
import { listArticles, getArticleDetails } from '../controllers/articles.controller';

const router = Router();

router.get('/', validate(listArticlesSchema), listArticles);
router.get('/:id', validate(articleDetailsSchema), getArticleDetails);

export { router as articlesRouter };
