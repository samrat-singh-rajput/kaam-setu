import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkerVerification extends Document {
  worker: mongoose.Types.ObjectId;
  applicantName: string;
  trade: string;
  location: string;
  aadhaarNumber: string;
  aadhaarScanFront: string;
  aadhaarScanBack: string;
  itiCertificateScan: string;
  policeClearanceScan: string;
  selfieScan: string;
  ocrMatchRate: number; // e.g. 99.2
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'REUPLOAD_REQUESTED';
  rejectionReason?: string;
  createdAt: Date;
}

const WorkerVerificationSchema = new Schema<IWorkerVerification>(
  {
    worker: { type: Schema.Types.ObjectId, ref: 'WorkerProfile', required: true },
    applicantName: { type: String, required: true },
    trade: { type: String, required: true },
    location: { type: String, default: 'Sector 18, Gurgaon' },
    aadhaarNumber: { type: String, required: true },
    aadhaarScanFront: { type: String, default: 'aadhaar_front.png' },
    aadhaarScanBack: { type: String, default: 'aadhaar_back.png' },
    itiCertificateScan: { type: String, default: 'iti_cert.png' },
    policeClearanceScan: { type: String, default: 'police_clearance.png' },
    selfieScan: { type: String, default: 'selfie.png' },
    ocrMatchRate: { type: Number, default: 99.2 },
    status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED', 'REUPLOAD_REQUESTED'], default: 'PENDING' },
    rejectionReason: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model<IWorkerVerification>('WorkerVerification', WorkerVerificationSchema);
