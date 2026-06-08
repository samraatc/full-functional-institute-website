import { Testimonial } from '../models/Testimonial.model.js';
import { AppError } from '../utils/AppError.js';
import { uploadBuffer } from './upload.service.js';

const PHOTO_OPTS = { folder: 'dccinfotech/testimonials', transformation: [{ width: 200, height: 200, crop: 'fill' }] };

export const TestimonialService = {
  async getAll() {
    return Testimonial.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
  },
  async create(data, photoFile) {
    if (photoFile) {
      const result = await uploadBuffer(photoFile.buffer, PHOTO_OPTS);
      data.photo = { url: result.secure_url, publicId: result.public_id };
    }
    return Testimonial.create(data);
  },
  async update(id, data, photoFile) {
    if (photoFile) {
      const result = await uploadBuffer(photoFile.buffer, PHOTO_OPTS);
      data.photo = { url: result.secure_url, publicId: result.public_id };
    }
    const t = await Testimonial.findByIdAndUpdate(id, data, { new: true });
    if (!t) throw new AppError('Testimonial not found', 404);
    return t;
  },
};
