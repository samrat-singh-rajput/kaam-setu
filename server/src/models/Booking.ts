import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  bookingId: string; // e.g. KS-892401
  user: mongoose.Types.ObjectId;
  worker: mongoose.Types.ObjectId;
  serviceName: string;
  issueDescription: string;
  status: 'REQUESTED' | 'ACCEPTED' | 'ON_THE_WAY' | 'ARRIVED' | 'IN_PROGRESS' | 'WORK_COMPLETED' | 'WORK_DONE' | 'COMPLETED' | 'CANCELLED';
  otp: number;
  
  // Fare & Financial breakdown
  visitFee: number; // e.g. ₹200 (Subject to 10% KaamSetu Commission)
  workFee: number;  // e.g. ₹800 (0% Commission)
  materialCost: number; // e.g. ₹300 (0% Commission)
  platformFee: number; // e.g. ₹20 (Customer convenience fee)
  totalAmount: number; // Total paid by user: visitFee + workFee + materialCost + platformFee

  // Calculated Commission & Net Worker Payout
  commissionRate: number; // 0.10 (10%)
  commissionAmount: number; // visitFee * commissionRate (e.g. ₹20)
  netWorkerPayout: number; // (visitFee - commissionAmount) + workFee + materialCost

  paymentMode: 'UPI' | 'CASH' | 'CARD';
  paymentStatus: 'PENDING' | 'PAID' | 'REFUNDED';
  ratingSubmitted: boolean;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    bookingId: { type: String, required: true, unique: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    worker: { type: Schema.Types.ObjectId, ref: 'WorkerProfile', required: true },
    serviceName: { type: String, required: true },
    issueDescription: { type: String, default: '' },
    status: {
      type: String,
      enum: ['REQUESTED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED', 'IN_PROGRESS', 'WORK_COMPLETED', 'WORK_DONE', 'COMPLETED', 'CANCELLED'],
      default: 'ACCEPTED'
    },
    otp: { type: Number, required: true, default: 4892 },
    visitFee: { type: Number, required: true, default: 199 },
    workFee: { type: Number, default: 0 },
    materialCost: { type: Number, default: 0 },
    platformFee: { type: Number, default: 19 },
    totalAmount: { type: Number, required: true, default: 218 },
    commissionRate: { type: Number, default: 0.10 },
    commissionAmount: { type: Number, default: 19.9 },
    netWorkerPayout: { type: Number, default: 179.1 },
    paymentMode: { type: String, enum: ['UPI', 'CASH', 'CARD'], default: 'UPI' },
    paymentStatus: { type: String, enum: ['PENDING', 'PAID', 'REFUNDED'], default: 'PENDING' },
    ratingSubmitted: { type: Boolean, default: false },
    address: { type: String, default: 'Flat 402, Sunshine Apartments, Sector 62, Noida' }
  },
  { timestamps: true }
);

export default mongoose.model<IBooking>('Booking', BookingSchema);
