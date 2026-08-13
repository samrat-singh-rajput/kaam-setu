import { Router } from 'express';
import { getWorkerEarnings } from '../controllers/earningsController.js';
import { authenticateJWT, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/worker', authenticateJWT, requireRole('WORKER'), getWorkerEarnings);

export default router;
