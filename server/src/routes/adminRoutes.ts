import { Router } from 'express';
import { getAdminStats, getPendingVerifications, approveWorkerVerification } from '../controllers/adminController.js';
import { authenticateJWT, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/stats', authenticateJWT, requireRole('ADMIN'), getAdminStats);
router.get('/verifications', authenticateJWT, requireRole('ADMIN'), getPendingVerifications);
router.put('/verifications/:id/approve', authenticateJWT, requireRole('ADMIN'), approveWorkerVerification);

export default router;
