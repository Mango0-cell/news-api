import { Router } from 'express';
import { validate } from '../middleware/validate';
import { listBreakingEventsSchema } from '../validators/breakingEvents.validator';
import { listBreakingEvents } from '../controllers/breakingEvents.controller';

const router = Router();

router.get('/', validate(listBreakingEventsSchema), listBreakingEvents);

export { router as breakingEventsRouter };
