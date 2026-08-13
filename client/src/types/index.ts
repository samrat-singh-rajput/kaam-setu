export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  phone: string;
  role: 'USER' | 'WORKER' | 'ADMIN';
  avatar?: string;
  city?: string;
  pincode?: string;
  address?: string;
  workerProfile?: string;
}

export interface WorkerProfile {
  id: string;
  _id?: string;
  user: User | string;
  trade: string;
  title: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  jobsAccepted: number;
  jobsCompleted: number;
  completionRate: number;
  expYears: string;
  visitFee: number; // Subject to 10% KaamSetu Commission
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
}

export interface ServiceItem {
  name: string;
  price: number;
  duration: string;
  description: string;
}

export interface Service {
  id: string;
  _id?: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  startingPrice: number;
  subCategories: ServiceItem[];
  color: string;
  tag: string;
}

export interface Job {
  id: string;
  _id?: string;
  user: User | string;
  title: string;
  category: string;
  description: string;
  urgent: boolean;
  budget: number;
  generalArea: string; // Safe for unaccepted workers
  exactAddress?: string; // Revealed after worker accepts
  userPhone?: string; // Revealed after worker accepts
  status: 'OPEN' | 'WORKER_INTERESTED' | 'ASSIGNED' | 'IN_PROGRESS' | 'WORK_COMPLETED' | 'CLOSED';
  createdAt: string;
}

export interface Booking {
  id: string;
  _id?: string;
  bookingId: string;
  user: User | string;
  worker: WorkerProfile | string;
  serviceName: string;
  issueDescription: string;
  status: 'REQUESTED' | 'ACCEPTED' | 'ON_THE_WAY' | 'ARRIVED' | 'IN_PROGRESS' | 'WORK_COMPLETED' | 'WORK_DONE' | 'COMPLETED' | 'CANCELLED';
  otp: number;
  
  // Fare details
  visitFee: number; // ₹200 (Subject to 10% Commission)
  workFee: number;  // ₹800 (0% Commission)
  materialCost: number; // ₹300 (0% Commission)
  platformFee: number; // ₹19
  totalAmount: number;

  commissionRate: number; // 0.10
  commissionAmount: number; // 10% of visitFee ONLY
  netWorkerPayout: number;

  paymentMode: 'UPI' | 'CASH' | 'CARD';
  paymentStatus: 'PENDING' | 'PAID' | 'REFUNDED';
  ratingSubmitted: boolean;
  address: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  booking: string;
  transactionId: string;
  visitFee: number;
  workFee: number;
  materialCost: number;
  platformFee: number;
  totalAmount: number;
  commissionAmount: number;
  paymentMethod: string;
  status: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  verifiedBooking: boolean;
  tags: string[];
  createdAt: string;
}

export interface EarningsSummary {
  totalNetEarnings: number;
  totalGross: number;
  totalCommission: number;
  totalTips: number;
  completedJobsCount: number;
}

export interface WorkerVerification {
  id: string;
  _id?: string;
  worker: WorkerProfile;
  applicantName: string;
  trade: string;
  location: string;
  aadhaarNumber: string;
  ocrMatchRate: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'REUPLOAD_REQUESTED';
}
