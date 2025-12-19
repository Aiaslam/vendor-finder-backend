import mongoose from 'mongoose';
import { config } from 'dotenv';

config();

const { MONGO_URI } = process.env;

if (!MONGO_URI) {
  console.error('✗ MONGO_URI is not defined in environment variables');
  process.exit(1);
}

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGO_URI, {
      family: 4,
    });
    console.log('✓ MongoDB connected successfully');
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('✗ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('⚠ MongoDB disconnected');
    });
  } catch (error) {
    console.error('✗ MongoDB connection error:', error);
    throw error;
  }
};

export default connectDB;
