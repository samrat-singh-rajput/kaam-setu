import { Request, Response } from 'express';
import Job from '../models/Job.js';
import WorkerProfile from '../models/WorkerProfile.js';
import { AuthRequest } from '../middleware/auth.js';

export const createJob = async (req: AuthRequest, res: Response) => {
  try {
    const { title, category, description, urgent, budget, generalArea, exactAddress, userPhone } = req.body;
    const job = await Job.create({
      user: req.user!.id,
      title,
      category,
      description,
      urgent: urgent || false,
      budget,
      generalArea: generalArea || 'Sector 62, Noida',
      exactAddress: exactAddress || 'Sector 62, Noida',
      userPhone: userPhone || req.user!.email
    });
    res.status(201).json({ success: true, job });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOpenJobsFeed = async (req: Request, res: Response) => {
  try {
    const jobs = await Job.find({ status: 'OPEN' }).sort({ createdAt: -1 });

    // Sanitize for Privacy before worker accepts
    const sanitizedJobs = jobs.map(j => ({
      id: j._id,
      title: j.title,
      category: j.category,
      description: j.description,
      urgent: j.urgent,
      budget: j.budget,
      generalArea: j.generalArea, // Safe general area
      createdAt: j.createdAt
      // Notice: exactAddress and userPhone are omitted for worker privacy
    }));

    res.json({ success: true, count: sanitizedJobs.length, jobs: sanitizedJobs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const applyToJob = async (req: AuthRequest, res: Response) => {
  try {
    const workerProfile = await WorkerProfile.findOne({ user: req.user!.id });
    if (!workerProfile) return res.status(404).json({ success: false, message: 'Worker profile not found' });

    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });

    if (!job.applicants.includes(workerProfile._id as any)) {
      job.applicants.push(workerProfile._id as any);
      job.status = 'WORKER_INTERESTED';
      await job.save();
    }

    res.json({ success: true, message: 'Applied to job successfully', job });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
