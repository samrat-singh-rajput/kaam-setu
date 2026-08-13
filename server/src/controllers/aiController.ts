import { Request, Response } from 'express';
import WorkerProfile from '../models/WorkerProfile.js';

export const handleSetuAIChat = async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    const lower = (prompt || '').toLowerCase();

    let reply = "Hello! I am **Setu AI**, your smart KaamSetu assistant. How can I help you find verified skilled workers today?";
    let suggestedAction = 'nearby';

    if (lower.includes('electrician') || lower.includes('spark') || lower.includes('mcb') || lower.includes('fan') || lower.includes('wire')) {
      reply = "I noticed you need electrical work! Based on your location in Sector 62 Noida, I highly recommend **Ramesh Kumar** (4.9 ★, 450+ completed jobs, Aadhaar & Police Verified) or **Suresh Sharma** (4.8 ★).";
      suggestedAction = 'worker-profile';
    } else if (lower.includes('plumber') || lower.includes('leak') || lower.includes('pipe') || lower.includes('tap') || lower.includes('drain')) {
      reply = "For plumbing & pipe repairs, I suggest **Suresh Sharma** (Senior Plumbing Engineer, 6+ yrs exp, 18 min arrival).";
      suggestedAction = 'nearby';
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('how much')) {
      reply = "KaamSetu enforces 100% upfront transparent rate cards. Inspection / Visit fees start at ₹199, switchboard repairs at ₹149, and ceiling fan mounting at ₹199 with a 30-day rework guarantee.";
      suggestedAction = 'find-services';
    } else if (lower.includes('compare')) {
      reply = "You can compare Ramesh Kumar, Suresh Sharma, and Amit Verma side-by-side on ratings, visit fees, ETA, and warranties!";
      suggestedAction = 'compare';
    }

    res.json({ success: true, reply, suggestedAction });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const recommendWorkersAI = async (req: Request, res: Response) => {
  try {
    const { trade = 'Electrician', category } = req.query;

    const workers = await WorkerProfile.find({ isOnline: true }).populate('user', 'name email phone avatar city');

    // AI Scoring Formula emphasizing Reputation, Completion Rate, and Rating over just lowest price
    const scoredWorkers = workers.map(w => {
      const ratingScore = (w.rating / 5) * 40; // Max 40 pts
      const completionScore = (w.completionRate / 100) * 30; // Max 30 pts
      const jobsScore = Math.min((w.jobsCompleted / 500) * 20, 20); // Max 20 pts
      const verificationBonus = (w.aadhaarVerified && w.policeCleared ? 10 : 0); // Max 10 pts

      const totalAIScore = Number((ratingScore + completionScore + jobsScore + verificationBonus).toFixed(1));

      return {
        worker: w,
        aiScore: totalAIScore,
        matchReason: `High reputation (${w.rating}★), ${w.jobsCompleted}+ completed jobs, and ${w.completionRate}% completion rate.`
      };
    });

    scoredWorkers.sort((a, b) => b.aiScore - a.aiScore);

    res.json({ success: true, recommendations: scoredWorkers });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
