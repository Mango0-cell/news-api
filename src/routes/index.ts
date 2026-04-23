import { Router } from 'express';
import { articlesRouter } from './articles.routes';
import { breakingEventsRouter } from './breakingEvents.routes';
import { healthRouter } from './health.routes';

const router = Router();

router.use('/articles', articlesRouter);
router.use('/breaking-events', breakingEventsRouter);
router.use('/health', healthRouter);

export { router as apiRouter };
