import mongoose, { Schema, Document } from 'mongoose';

export interface IPayment extends Document {
  booking: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  worker: mongoose.Types.ObjectId;
  transactionId: string;
  visitFee: number;
  workFee: number;
  materialCost: number;
  platformFee: number;
  totalAmount: number;
  commissionAmount: number; // 10% of Visit Fee ONLY
  paymentMethod: 'UPI' | 'CASH' | 'CARD';
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  qrCodeUrl: string;
  createdAt: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    worker: { type: Schema.Types.ObjectId, ref: 'WorkerProfile', required: true },
    transactionId: { type: String, required: true },
    visitFee: { type: Number, required: true },
    workFee: { type: Number, default: 0 },
    materialCost: { type: Number, default: 0 },
    platformFee: { type: Number, default: 19 },
    totalAmount: { type: Number, required: true },
    commissionAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['UPI', 'CASH', 'CARD'], default: 'UPI' },
    status: { type: String, enum: ['SUCCESS', 'FAILED', 'PENDING'], default: 'SUCCESS' },
    qrCodeUrl: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model<IPayment>('Payment', PaymentSchema);
