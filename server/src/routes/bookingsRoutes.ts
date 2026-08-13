import { Router } from 'express';
import { 
  createBooking, 
  getUserBookings, 
  getWorkerBookings, 
  updateBookingStatus, 
  confirmWorkDone 
} from '../controllers/bookingsController.js';
import { authenticateJWT, requireRole } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticateJWT, requireRole('USER'), createBooking);
router.get('/user', authenticateJWT, requireRole('USER'), getUserBookings);
router.get('/worker', authenticateJWT, requireRole('WORKER'), getWorkerBookings);
router.put('/:id/status', authenticateJWT, updateBookingStatus);
router.post('/:id/confirm-work-done', authenticateJWT, requireRole('USER'), confirmWorkDone);

export default router;
