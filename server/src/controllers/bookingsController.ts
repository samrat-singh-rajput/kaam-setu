import { Request, Response } from 'express';
import Booking from '../models/Booking.js';
import WorkerProfile from '../models/WorkerProfile.js';
import Earnings from '../models/Earnings.js';
import Commission from '../models/Commission.js';
import Payment from '../models/Payment.js';
import User from '../models/User.js';
import { AuthRequest } from '../middleware/auth.js';

export const createBooking = async (req: AuthRequest, res: Response) => {
  try {
    const { workerId, serviceName, issueDescription, address, paymentMode } = req.body;
    const worker = await WorkerProfile.findById(workerId);
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found' });

    const visitFee = worker.visitFee || 199;
    const platformFee = 19;
    const totalAmount = visitFee + platformFee;
    const commissionRate = parseFloat(process.env.COMMISSION_RATE || '0.10');
    const commissionAmount = visitFee * commissionRate; // 10% on VISIT FEE ONLY
    const netWorkerPayout = visitFee - commissionAmount;

    const bookingId = 'KS-' + Math.floor(100000 + Math.random() * 900000);
    const otp = Math.floor(1000 + Math.random() * 9000);

    const booking = await Booking.create({
      bookingId,
      user: req.user!.id,
      worker: worker._id,
      serviceName: serviceName || 'General Skilled Service',
      issueDescription: issueDescription || 'Service request',
      status: 'ACCEPTED',
      otp,
      visitFee,
      workFee: 0,
      materialCost: 0,
      platformFee,
      totalAmount,
      commissionRate,
      commissionAmount,
      netWorkerPayout,
      paymentMode: paymentMode || 'UPI',
      address: address || 'Sector 62, Noida'
    });

    res.status(201).json({ success: true, booking });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserBookings = async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await Booking.find({ user: req.user!.id })
      .populate({ path: 'worker', populate: { path: 'user', select: 'name email phone avatar' } })
      .sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, bookings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getWorkerBookings = async (req: AuthRequest, res: Response) => {
  try {
    const workerProfile = await WorkerProfile.findOne({ user: req.user!.id });
    if (!workerProfile) return res.status(404).json({ success: false, message: 'Worker profile not found' });

    const bookings = await Booking.find({ worker: workerProfile._id })
      .populate('user', 'name email phone address city')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: bookings.length, bookings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBookingStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { status, workFee, materialCost } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    if (status) booking.status = status;
    if (workFee !== undefined) booking.workFee = parseFloat(workFee);
    if (materialCost !== undefined) booking.materialCost = parseFloat(materialCost);

    // Recalculate total fare & worker payout
    // Notice: Commission remains STRICTLY 10% on Visit Fee ONLY!
    const updatedTotal = booking.visitFee + booking.workFee + booking.materialCost + booking.platformFee;
    booking.totalAmount = updatedTotal;
    booking.netWorkerPayout = (booking.visitFee - booking.commissionAmount) + booking.workFee + booking.materialCost;

    await booking.save();
    res.json({ success: true, booking });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const confirmWorkDone = async (req: AuthRequest, res: Response) => {
  try {
    const { paymentMethod, transactionId } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    booking.status = 'COMPLETED';
    booking.paymentStatus = 'PAID';
    await booking.save();

    // Create Payment Record
    const txId = transactionId || 'TXN-' + Math.floor(10000000 + Math.random() * 90000000);
    const payment = await Payment.create({
      booking: booking._id,
      user: booking.user,
      worker: booking.worker,
      transactionId: txId,
      visitFee: booking.visitFee,
      workFee: booking.workFee,
      materialCost: booking.materialCost,
      platformFee: booking.platformFee,
      totalAmount: booking.totalAmount,
      commissionAmount: booking.commissionAmount, // 10% of visitFee ONLY
      paymentMethod: paymentMethod || 'UPI',
      status: 'SUCCESS'
    });

    // Create Commission Record
    await Commission.create({
      booking: booking._id,
      worker: booking.worker,
      visitFee: booking.visitFee,
      commissionRate: booking.commissionRate,
      commissionAmount: booking.commissionAmount,
      workFeeExempt: booking.workFee,
      materialCostExempt: booking.materialCost,
      status: 'COLLECTED'
    });

    // Create Earnings Record for Worker
    const userDoc = await User.findById(booking.user);
    await Earnings.create({
      worker: booking.worker,
      booking: booking._id,
      jobId: booking.bookingId,
      customerName: userDoc ? userDoc.name : 'Customer',
      serviceName: booking.serviceName,
      grossAmount: booking.totalAmount,
      visitFee: booking.visitFee,
      workFee: booking.workFee,
      materialCost: booking.materialCost,
      platformCommission: booking.commissionAmount,
      tipAmount: 0,
      netPayout: booking.netWorkerPayout,
      payoutStatus: 'COMPLETED'
    });

    res.json({ success: true, message: 'Work done confirmed and payment settled', booking, payment });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
