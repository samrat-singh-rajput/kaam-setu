import { Router } from 'express';
import { getWorkers, getWorkerById, updateWorkerStatus } from '../controllers/workersController.js';
import { authenticateJWT, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', getWorkers);
router.get('/:id', getWorkerById);
router.put('/status', authenticateJWT, requireRole('WORKER'), updateWorkerStatus);

export default router;
