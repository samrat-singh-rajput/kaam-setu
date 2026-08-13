import mongoose, { Schema, Document } from 'mongoose';

export interface IEarnings extends Document {
  worker: mongoose.Types.ObjectId;
  booking: mongoose.Types.ObjectId;
  jobId: string;
  customerName: string;
  serviceName: string;
  grossAmount: number;
  visitFee: number;
  workFee: number;
  materialCost: number;
  platformCommission: number; // 10% of visitFee ONLY
  tipAmount: number;
  netPayout: number;
  payoutStatus: 'COMPLETED' | 'TRANSFERRED' | 'PENDING';
  createdAt: Date;
}

const EarningsSchema = new Schema<IEarnings>(
  {
    worker: { type: Schema.Types.ObjectId, ref: 'WorkerProfile', required: true },
    booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    jobId: { type: String, required: true },
    customerName: { type: String, required: true },
    serviceName: { type: String, required: true },
    grossAmount: { type: Number, required: true },
    visitFee: { type: Number, required: true },
    workFee: { type: Number, default: 0 },
    materialCost: { type: Number, default: 0 },
    platformCommission: { type: Number, required: true },
    tipAmount: { type: Number, default: 0 },
    netPayout: { type: Number, required: true },
    payoutStatus: { type: String, enum: ['COMPLETED', 'TRANSFERRED', 'PENDING'], default: 'COMPLETED' }
  },
  { timestamps: true }
);

export default mongoose.model<IEarnings>('Earnings', EarningsSchema);
