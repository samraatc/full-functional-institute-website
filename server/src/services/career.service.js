import { Career } from '../models/Career.model.js';
import { AppError } from '../utils/AppError.js';
import { uploadBuffer } from './upload.service.js';
import { logger } from '../utils/logger.js';

export const CareerService = {
  async getActive() {
    return Career.find({ isActive: true }).select('-applications').sort({ postedAt: -1 }).lean();
  },
  async getAll() {
    return Career.find().sort({ postedAt: -1 }).lean();
  },
  async apply(id, data, resumeFile) {
    const career = await Career.findById(id);
    if (!career || !career.isActive) throw new AppError('Position not found or closed', 404);
    let resumeUrl;
    if (resumeFile) {
      const result = await uploadBuffer(resumeFile.buffer, { folder: 'dccinfotech/resumes', resource_type: 'raw' });
      resumeUrl = result.secure_url;
    }
    career.applications.push({ ...data, resumeUrl });
    await career.save();
    logger.info('Career application received', { careerId: id, email: data.email });
    return { message: 'Application submitted successfully' };
  },
  async create(data) {
    return Career.create(data);
  },
  async update(id, data) {
    const c = await Career.findByIdAndUpdate(id, data, { new: true });
    if (!c) throw new AppError('Career not found', 404);
    return c;
  },
};
