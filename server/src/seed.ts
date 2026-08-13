import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';

import User from './models/User.js';
import WorkerProfile from './models/WorkerProfile.js';
import Service from './models/Service.js';
import Job from './models/Job.js';
import Booking from './models/Booking.js';
import Review from './models/Review.js';
import Earnings from './models/Earnings.js';
import WorkerVerification from './models/WorkerVerification.js';

dotenv.config();

export const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding KaamSetu MongoDB Database with sample demo data...');

    // Clear existing collections
    await User.deleteMany({});
    await WorkerProfile.deleteMany({});
    await Service.deleteMany({});
    await Job.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});
    await Earnings.deleteMany({});
    await WorkerVerification.deleteMany({});

    const passwordHash = await bcrypt.hash('password123', 10);
    const adminHash = await bcrypt.hash('admin123', 10);

    // 1. Create Users
    const customerUser = await User.create({
      name: 'Anuj Singh',
      email: 'user@kaamsetu.in',
      password: passwordHash,
      phone: '+91 98765 00000',
      role: 'USER',
      city: 'Sector 62, Noida',
      address: 'Flat 402, Sunshine Apartments, Sector 62, Noida'
    });

    const rameshUser = await User.create({
      name: 'Ramesh Kumar',
      email: 'ramesh@kaamsetu.in',
      password: passwordHash,
      phone: '+91 98765 43210',
      role: 'WORKER',
      city: 'Sector 62, Noida'
    });

    const sureshUser = await User.create({
      name: 'Suresh Sharma',
      email: 'suresh@kaamsetu.in',
      password: passwordHash,
      phone: '+91 98123 45678',
      role: 'WORKER',
      city: 'Indirapuram, Ghaziabad'
    });

    const anitaUser = await User.create({
      name: 'Anita Devi',
      email: 'anita@kaamsetu.in',
      password: passwordHash,
      phone: '+91 97654 32109',
      role: 'WORKER',
      city: 'Sector 18, Noida'
    });

    const adminUser = await User.create({
      name: 'System Admin',
      email: 'admin@kaamsetu.in',
      password: adminHash,
      phone: '+91 99999 88888',
      role: 'ADMIN',
      city: 'Noida HQ'
    });

    // 2. Create Worker Profiles
    const rameshProfile = await WorkerProfile.create({
      user: rameshUser._id,
      trade: 'Electrician',
      title: 'Master Senior Electrician',
      bio: 'Government ITI Certified Master Electrician with over 8 years of hands-on experience in residential rewiring, heavy industrial DB box setups, inverter line installation, and short circuit troubleshooting.',
      rating: 4.9,
      reviewsCount: 184,
      jobsAccepted: 460,
      jobsCompleted: 450,
      completionRate: 98,
      expYears: '8+ Years',
      visitFee: 199, // Visit Fee = ₹199 -> KaamSetu Commission = 10% (₹19.9)
      hourlyRate: 299,
      tags: ['MCB Repair', '3-Phase Wiring', 'Inverter Setup'],
      aadhaarVerified: true,
      policeCleared: true,
      itiCertified: true,
      verificationStatus: 'VERIFIED',
      isOnline: true,
      serviceArea: 'Sector 62, Noida (Serves within 10 km)',
      lat: 28.6280,
      lng: 77.3649,
      portfolioImages: [
        'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&auto=format&fit=crop&q=80'
      ]
    });

    const sureshProfile = await WorkerProfile.create({
      user: sureshUser._id,
      trade: 'Plumbing',
      title: 'Senior Plumbing Engineer',
      bio: 'Expert in high pressure pipe unclogging, bathroom sanitary fittings, and leak detection.',
      rating: 4.8,
      reviewsCount: 142,
      jobsAccepted: 390,
      jobsCompleted: 380,
      completionRate: 97,
      expYears: '6+ Years',
      visitFee: 199,
      hourlyRate: 279,
      tags: ['Pipe Leaks', 'Tap Fitting', 'Drain Unclogging'],
      aadhaarVerified: true,
      policeCleared: true,
      verificationStatus: 'VERIFIED',
      isOnline: true,
      serviceArea: 'Indirapuram, Ghaziabad'
    });

    const anitaProfile = await WorkerProfile.create({
      user: anitaUser._id,
      trade: 'Deep Cleaning',
      title: 'Home Cleaning Team Lead',
      bio: 'Specialized in eco-friendly chemical home deep cleaning, kitchen degreasing, and sofa shampooing.',
      rating: 4.9,
      reviewsCount: 210,
      jobsAccepted: 530,
      jobsCompleted: 520,
      completionRate: 99,
      expYears: '5+ Years',
      visitFee: 299,
      hourlyRate: 499,
      tags: ['Full House Deep Clean', 'Kitchen Sanitization'],
      aadhaarVerified: true,
      policeCleared: true,
      verificationStatus: 'VERIFIED',
      isOnline: true
    });

    // 3. Create Services Catalog
    await Service.create([
      {
        name: 'Electrical Works',
        category: 'electrical',
        icon: 'Zap',
        description: 'Wiring, MCB, switchboards, fans, chandeliers and fault troubleshooting.',
        startingPrice: 149,
        color: '#FF6B00',
        subCategories: [
          { name: 'Switchboard & Socket Installation / Repair', price: 149, duration: '20 mins', description: 'Fix loose wiring or burnt sockets.' },
          { name: 'Ceiling Fan Installation & Balance', price: 199, duration: '30 mins', description: 'Mount ceiling fan with anchor rods.' },
          { name: 'MCB / Fuse Box Replacement', price: 299, duration: '45 mins', description: 'Fix tripping MCB line.' }
        ]
      },
      {
        name: 'Plumbing & Drainage',
        category: 'plumbing',
        icon: 'Wrench',
        description: 'Pipe leaks, taps, basin unclogging, flush tank and geyser fitting.',
        startingPrice: 129,
        color: '#0284C7',
        subCategories: [
          { name: 'Tap Repair & Gasket Replacement', price: 129, duration: '15 mins', description: 'Fix leaking taps and washers.' },
          { name: 'Basin / Sink Drain Unclogging', price: 249, duration: '30 mins', description: 'High pressure drain snake clearance.' }
        ]
      }
    ]);

    // 4. Create Active & Past Bookings
    const activeBooking = await Booking.create({
      bookingId: 'KS-892401',
      user: customerUser._id,
      worker: rameshProfile._id,
      serviceName: 'Switchboard & Socket Repair',
      issueDescription: 'Sparks coming from bedroom switchboard when turning on AC.',
      status: 'IN_PROGRESS',
      otp: 4892,
      visitFee: 199,
      workFee: 0,
      materialCost: 0,
      platformFee: 19,
      totalAmount: 218,
      commissionRate: 0.10,
      commissionAmount: 19.9, // 10% on ₹199 Visit Fee ONLY!
      netWorkerPayout: 179.1,
      paymentMode: 'UPI',
      paymentStatus: 'PENDING',
      address: 'Flat 402, Sunshine Apartments, Sector 62, Noida'
    });

    // 5. Create Reviews
    await Review.create({
      booking: activeBooking._id,
      user: customerUser._id,
      userName: 'Dr. Alok Verma',
      worker: rameshProfile._id,
      rating: 5,
      comment: 'Ramesh arrived within 15 minutes of booking! Fixed a critical MCB short circuit in my clinic very professionally. Upfront rate card pricing without any extra demand.',
      verifiedBooking: true,
      tags: ['Fast Arrival', 'Fair Pricing', 'Clean Work']
    });

    // 6. Create Earnings Ledger Entries for Ramesh
    await Earnings.create({
      worker: rameshProfile._id,
      booking: activeBooking._id,
      jobId: 'JOB-9812',
      customerName: 'Anuj Singh',
      serviceName: 'Switchboard Repair',
      grossAmount: 299,
      visitFee: 199,
      workFee: 100,
      materialCost: 0,
      platformCommission: 19.9,
      tipAmount: 50,
      netPayout: 329.1,
      payoutStatus: 'COMPLETED'
    });

    // 7. Create Verification Queue Applications
    await WorkerVerification.create({
      worker: sureshProfile._id,
      applicantName: 'Rajesh Verma',
      trade: 'Plumber & Pipe Specialist',
      location: 'Sector 18, Gurgaon',
      aadhaarNumber: 'XXXX-XXXX-8921',
      ocrMatchRate: 99.2,
      status: 'PENDING'
    });

    console.log('✅ KaamSetu MongoDB Database Seeded Successfully!');
  } catch (error) {
    console.error('❌ Seeding Failed:', error);
  }
};

// If executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  connectDB().then(async () => {
    await seedDatabase();
    process.exit(0);
  });
}
