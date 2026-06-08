import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

export const connectDB = async () => {
  const required = ['MONGO_URI', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET'];
  required.forEach((k) => {
    if (!process.env[k]) throw new Error(`Missing required environment variable: ${k}`);
  });

  await mongoose.connect(process.env.MONGO_URI, {
    maxPoolSize: 10,
  });

  logger.info('MongoDB connected');

  mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'));
  mongoose.connection.on('error', (err) => logger.error('MongoDB error', { err }));
};
