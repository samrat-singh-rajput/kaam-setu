import { Router } from 'express';
import { handleSetuAIChat, recommendWorkersAI } from '../controllers/aiController.js';

const router = Router();

router.post('/chat', handleSetuAIChat);
router.get('/recommendations', recommendWorkersAI);

export default router;
