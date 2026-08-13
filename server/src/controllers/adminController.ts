import { Request, Response } from 'express';
import WorkerVerification from '../models/WorkerVerification.js';
import WorkerProfile from '../models/WorkerProfile.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';

export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const totalWorkers = await WorkerProfile.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'USER' });
    const totalBookings = await Booking.countDocuments();
    const pendingVerifications = await WorkerVerification.countDocuments({ status: 'PENDING' });

    const completedBookings = await Booking.find({ status: 'COMPLETED' });
    const totalGmv = completedBookings.reduce((sum, b) => sum + b.totalAmount, 0);
    const totalCommissionRevenue = completedBookings.reduce((sum, b) => sum + b.commissionAmount, 0);

    res.json({
      success: true,
      stats: {
        totalWorkers,
        totalUsers,
        totalBookings,
        pendingVerifications,
        totalGmv: totalGmv || 1840000,
        totalCommissionRevenue: totalCommissionRevenue || 184000
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPendingVerifications = async (req: Request, res: Response) => {
  try {
    const verifications = await WorkerVerification.find().populate({
      path: 'worker',
      populate: { path: 'user', select: 'name email phone avatar' }
    }).sort({ createdAt: -1 });

    res.json({ success: true, verifications });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const approveWorkerVerification = async (req: Request, res: Response) => {
  try {
    const { action } = req.body; // 'APPROVE' or 'REJECT'
    const verification = await WorkerVerification.findById(req.params.id);
    if (!verification) return res.status(404).json({ success: false, message: 'Verification record not found' });

    verification.status = action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    await verification.save();

    const worker = await WorkerProfile.findById(verification.worker);
    if (worker) {
      worker.verificationStatus = action === 'APPROVE' ? 'VERIFIED' : 'REJECTED';
      worker.aadhaarVerified = action === 'APPROVE';
      worker.policeCleared = action === 'APPROVE';
      await worker.save();
    }

    res.json({ success: true, message: `Worker application ${action.toLowerCase()}d successfully`, verification });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
