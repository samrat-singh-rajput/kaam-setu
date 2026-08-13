import { Response } from 'express';
import Earnings from '../models/Earnings.js';
import WorkerProfile from '../models/WorkerProfile.js';
import { AuthRequest } from '../middleware/auth.js';

export const getWorkerEarnings = async (req: AuthRequest, res: Response) => {
  try {
    const workerProfile = await WorkerProfile.findOne({ user: req.user!.id });
    if (!workerProfile) return res.status(404).json({ success: false, message: 'Worker profile not found' });

    const earnings = await Earnings.find({ worker: workerProfile._id }).sort({ createdAt: -1 });

    const totalNetEarnings = earnings.reduce((sum, item) => sum + item.netPayout, 0);
    const totalGross = earnings.reduce((sum, item) => sum + item.grossAmount, 0);
    const totalCommission = earnings.reduce((sum, item) => sum + item.platformCommission, 0);
    const totalTips = earnings.reduce((sum, item) => sum + item.tipAmount, 0);

    res.json({
      success: true,
      summary: {
        totalNetEarnings,
        totalGross,
        totalCommission,
        totalTips,
        completedJobsCount: earnings.length
      },
      earnings
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
