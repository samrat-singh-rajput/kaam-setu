import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkerProfile extends Document {
  user: mongoose.Types.ObjectId;
  trade: string; // e.g. Electrician, Plumber, Carpenter, AC Technician
  title: string; // e.g. Senior Master Electrician
  bio: string;
  rating: number;
  reviewsCount: number;
  jobsAccepted: number;
  jobsCompleted: number;
  completionRate: number; // percentage, e.g. 98%
  expYears: string;
  visitFee: number; // e.g. ₹199 - THIS IS WHAT KAAMSETU COMMISSION IS BASED ON!
  hourlyRate: number;
  tags: string[];
  aadhaarVerified: boolean;
  policeCleared: boolean;
  itiCertified: boolean;
  verificationStatus: 'PENDING' | 'VERIFIED' | 'REJECTED';
  portfolioImages: string[];
  isOnline: boolean;
  serviceArea: string;
  lat: number;
  lng: number;
  distanceKm?: string;
  etaMins?: string;
  createdAt: Date;
  updatedAt: Date;
}

const WorkerProfileSchema = new Schema<IWorkerProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    trade: { type: String, required: true },
    title: { type: String, required: true },
    bio: { type: String, default: '' },
    rating: { type: Number, default: 4.8 },
    reviewsCount: { type: Number, default: 120 },
    jobsAccepted: { type: Number, default: 460 },
    jobsCompleted: { type: Number, default: 450 },
    completionRate: { type: Number, default: 98 },
    expYears: { type: String, default: '5+ Years' },
    visitFee: { type: Number, default: 199, required: true },
    hourlyRate: { type: Number, default: 299 },
    tags: [{ type: String }],
    aadhaarVerified: { type: Boolean, default: true },
    policeCleared: { type: Boolean, default: true },
    itiCertified: { type: Boolean, default: true },
    verificationStatus: { type: String, enum: ['PENDING', 'VERIFIED', 'REJECTED'], default: 'VERIFIED' },
    portfolioImages: [{ type: String }],
    isOnline: { type: Boolean, default: true },
    serviceArea: { type: String, default: 'Sector 62, Noida' },
    lat: { type: Number, default: 28.6280 },
    lng: { type: Number, default: 77.3649 }
  },
  { timestamps: true }
);

export default mongoose.model<IWorkerProfile>('WorkerProfile', WorkerProfileSchema);
