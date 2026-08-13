import mongoose, { Schema, Document } from 'mongoose';

export interface IReview extends Document {
  booking: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  userName: string;
  worker: mongoose.Types.ObjectId;
  rating: number; // 1 to 5
  comment: string;
  verifiedBooking: boolean;
  tags: string[];
  createdAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    booking: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    userName: { type: String, default: 'Anuj Singh' },
    worker: { type: Schema.Types.ObjectId, ref: 'WorkerProfile', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    verifiedBooking: { type: Boolean, default: true },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model<IReview>('Review', ReviewSchema);
