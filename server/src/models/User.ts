import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: 'USER' | 'WORKER' | 'ADMIN';
  avatar?: string;
  city?: string;
  pincode?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    role: { type: String, enum: ['USER', 'WORKER', 'ADMIN'], default: 'USER' },
    avatar: { type: String, default: '' },
    city: { type: String, default: 'Sector 62, Noida' },
    pincode: { type: String, default: '201301' },
    address: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
