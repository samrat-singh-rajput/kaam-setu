import { Router } from 'express';
import { createJob, getOpenJobsFeed, applyToJob } from '../controllers/jobsController.js';
import { authenticateJWT, requireRole } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticateJWT, requireRole('USER'), createJob);
router.get('/feed', authenticateJWT, getOpenJobsFeed);
router.post('/:id/apply', authenticateJWT, requireRole('WORKER'), applyToJob);

export default router;
