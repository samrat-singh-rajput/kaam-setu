import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import servicesRoutes from './routes/servicesRoutes.js';
import workersRoutes from './routes/workersRoutes.js';
import jobsRoutes from './routes/jobsRoutes.js';
import bookingsRoutes from './routes/bookingsRoutes.js';
import earningsRoutes from './routes/earningsRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));

// Base API Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'KaamSetu REST API Server is running smoothly!', timestamp: new Date() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/workers', workersRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/earnings', earningsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);

// Error Middleware
app.use(errorHandler);

// Start Server & Connect DB
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 KaamSetu REST API Server listening at http://localhost:${PORT}`);
  });
});
