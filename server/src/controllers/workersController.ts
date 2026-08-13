import { Request, Response } from 'express';
import WorkerProfile from '../models/WorkerProfile.js';

export const getWorkers = async (req: Request, res: Response) => {
  try {
    const { trade, minRating, maxPrice, search } = req.query;
    let query: any = {};

    if (trade && trade !== 'All') {
      query.trade = new RegExp(trade as string, 'i');
    }
    if (minRating) {
      query.rating = { $gte: parseFloat(minRating as string) };
    }
    if (maxPrice) {
      query.hourlyRate = { $lte: parseFloat(maxPrice as string) };
    }

    const workers = await WorkerProfile.find(query).populate('user', 'name email phone avatar city');
    res.json({ success: true, count: workers.length, workers });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getWorkerById = async (req: Request, res: Response) => {
  try {
    const worker = await WorkerProfile.findById(req.params.id).populate('user', 'name email phone avatar city');
    if (!worker) return res.status(404).json({ success: false, message: 'Worker profile not found' });
    res.json({ success: true, worker });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateWorkerStatus = async (req: Request, res: Response) => {
  try {
    const { isOnline } = req.body;
    const worker = await WorkerProfile.findOneAndUpdate(
      { user: (req as any).user.id },
      { isOnline },
      { new: true }
    );
    res.json({ success: true, worker });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
