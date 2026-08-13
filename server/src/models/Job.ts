import mongoose, { Schema, Document } from 'mongoose';

export interface IJob extends Document {
  user: mongoose.Types.ObjectId;
  title: string;
  category: string;
  description: string;
  urgent: boolean;
  budget: number;
  generalArea: string; // Public for unaccepted workers
  exactAddress?: string; // Private until worker accepts
  userPhone?: string; // Private until worker accepts
  lat: number;
  lng: number;
  status: 'OPEN' | 'WORKER_INTERESTED' | 'ASSIGNED' | 'IN_PROGRESS' | 'WORK_COMPLETED' | 'CLOSED';
  assignedWorker?: mongoose.Types.ObjectId;
  applicants: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const JobSchema = new Schema<IJob>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    urgent: { type: Boolean, default: false },
    budget: { type: Number, required: true },
    generalArea: { type: String, default: 'Sector 62, Noida' },
    exactAddress: { type: String, default: 'Flat 402, Sunshine Apartments, Sector 62, Noida' },
    userPhone: { type: String, default: '+91 98765 00000' },
    lat: { type: Number, default: 28.6280 },
    lng: { type: Number, default: 77.3649 },
    status: { type: String, enum: ['OPEN', 'WORKER_INTERESTED', 'ASSIGNED', 'IN_PROGRESS', 'WORK_COMPLETED', 'CLOSED'], default: 'OPEN' },
    assignedWorker: { type: Schema.Types.ObjectId, ref: 'WorkerProfile' },
    applicants: [{ type: Schema.Types.ObjectId, ref: 'WorkerProfile' }]
  },
  { timestamps: true }
);

export default mongoose.model<IJob>('Job', JobSchema);
