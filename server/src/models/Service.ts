import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceItem {
  name: string;
  price: number;
  duration: string;
  description: string;
}

export interface IService extends Document {
  name: string;
  category: string;
  icon: string;
  description: string;
  startingPrice: number;
  subCategories: IServiceItem[];
  color: string;
  tag: string;
}

const ServiceSchema = new Schema<IService>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    icon: { type: String, default: 'Zap' },
    description: { type: String, default: '' },
    startingPrice: { type: Number, required: true },
    subCategories: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        duration: { type: String, default: '30 mins' },
        description: { type: String, default: '' }
      }
    ],
    color: { type: String, default: '#0B4F9C' },
    tag: { type: String, default: 'Instant Booking' }
  },
  { timestamps: true }
);

export default mongoose.model<IService>('Service', ServiceSchema);
