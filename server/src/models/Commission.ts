import mongoose, { Schema, Document } from 'mongoose';

export interface ICommission extends Document {
  booking: mongoose.Types.ObjectId;
  worker: mongoose.Types.ObjectId;
  visitFee: number;
  commissionRate: number; // 0.10
  commissionAmount: number; // 10% of Visit Fee ONLY
  workFeeExempt: number; // 0% commission
  materialCostExempt: number; // 0% commission
  status: 'COLLECTED' | 'SETTLED';
  createdAt: Date;
}

const CommissionSchema = new Schema<ICommission>(
  {
    booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    worker: { type: Schema.Types.ObjectId, ref: 'WorkerProfile', required: true },
    visitFee: { type: Number, required: true },
    commissionRate: { type: Number, default: 0.10 },
    commissionAmount: { type: Number, required: true },
    workFeeExempt: { type: Number, default: 0 },
    materialCostExempt: { type: Number, default: 0 },
    status: { type: String, enum: ['COLLECTED', 'SETTLED'], default: 'COLLECTED' }
  },
  { timestamps: true }
);

export default mongoose.model<ICommission>('Commission', CommissionSchema);
