import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import WorkerProfile from '../models/WorkerProfile.js';
import { AuthRequest } from '../middleware/auth.js';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, phone, role, trade, title, visitFee } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || 'USER'
    });

    let workerProfile = null;
    if (user.role === 'WORKER') {
      workerProfile = await WorkerProfile.create({
        user: user._id,
        trade: trade || 'Electrician',
        title: title || 'Master Skilled Worker',
        visitFee: visitFee || 199,
        hourlyRate: 299,
        bio: `${name} is a certified ${trade || 'Electrician'} serving Noida and NCR region.`,
        tags: [trade || 'Electrician', 'Quick Service']
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET || 'kaamsetu_super_secret_jwt_key_2026_stitch',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        city: user.city,
        workerProfile: workerProfile ? workerProfile._id : undefined
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    let workerProfile = null;
    if (user.role === 'WORKER') {
      workerProfile = await WorkerProfile.findOne({ user: user._id });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET || 'kaamsetu_super_secret_jwt_key_2026_stitch',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        city: user.city,
        workerProfile: workerProfile ? workerProfile._id : undefined
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Not authenticated' });
    const user = await User.findById(req.user.id).select('-password');
    let workerProfile = null;
    if (user?.role === 'WORKER') {
      workerProfile = await WorkerProfile.findOne({ user: user._id });
    }
    res.json({ success: true, user, workerProfile });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
