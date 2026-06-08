import { Gallery } from '../models/Gallery.model.js';
import { AppError } from '../utils/AppError.js';
import { buildPagination } from '../utils/apiResponse.js';
import { uploadBuffer } from './upload.service.js';
import { logger } from '../utils/logger.js';

export const GalleryService = {
  async getAll({ page = 1, limit = 20, category }) {
    const filter = { isActive: true };
    if (category) filter.category = category;
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Gallery.find(filter).sort({ createdAt: -1 }).limit(Number(limit)).skip(skip).lean(),
      Gallery.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async upload(file, { title, description, altText, category }) {
    const result = await uploadBuffer(file.buffer, {
      folder: 'dccinfotech/gallery',
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    });
    const item = await Gallery.create({
      title, description, altText, category,
      imageUrl: result.secure_url,
      publicId: result.public_id,
      width:  result.width,
      height: result.height,
    });
    logger.info('Gallery image uploaded', { publicId: result.public_id });
    return item;
  },

  async update(id, { title, description, altText, category }) {
    const item = await Gallery.findByIdAndUpdate(
      id,
      { title, description, altText, category },
      { new: true, runValidators: true, omitUndefined: true }
    );
    if (!item) throw new AppError('Gallery item not found', 404);
    return item;
  },

  async softDelete(id) {
    const item = await Gallery.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!item) throw new AppError('Gallery item not found', 404);
    return item;
  },
};
