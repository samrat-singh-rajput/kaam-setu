import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoMemoryServer: MongoMemoryServer | null = null;

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/kaamsetu';
    const useMemoryDb = process.env.USE_IN_MEMORY_DB === 'true';

    if (useMemoryDb) {
      console.log('🔄 Spinning up in-memory MongoDB Server for instant seamless execution...');
      mongoMemoryServer = await MongoMemoryServer.create();
      const uri = mongoMemoryServer.getUri();
      await mongoose.connect(uri);
      console.log('✅ Connected to In-Memory MongoDB Database successfully!');
      return;
    }

    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
      console.log(`✅ Connected to local MongoDB at ${mongoUri}`);
    } catch (err) {
      console.warn('⚠️ Local MongoDB connection failed or not running. Fallback to MongoMemoryServer...');
      mongoMemoryServer = await MongoMemoryServer.create();
      const uri = mongoMemoryServer.getUri();
      await mongoose.connect(uri);
      console.log('✅ Connected to Fallback In-Memory MongoDB Database!');
    }
  } catch (error) {
    console.error('❌ Database Connection Error:', error);
    process.exit(1);
  }
};
