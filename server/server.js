import 'dotenv/config';
import app from './src/app.js';
import { connectDB } from './src/config/db.js';
import { configureCloudinary } from './src/config/cloudinary.js';
import { logger } from './src/utils/logger.js';

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  configureCloudinary();
  app.listen(PORT, () => {
    logger.info(`API running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
  });
};

start().catch((err) => {
  logger.error('Failed to start server', { err });
  process.exit(1);
});
