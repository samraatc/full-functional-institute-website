import { Placement } from '../models/Placement.model.js';
import { buildPagination } from '../utils/apiResponse.js';
import { AppError } from '../utils/AppError.js';
import { uploadBuffer } from './upload.service.js';

export const PlacementService = {
  async getAll({ page = 1, limit = 20, batch, search }) {
    const filter = { isPublished: true };
    if (batch) filter.batch = Number(batch);
    if (search) filter.$text = { $search: search };
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Placement.find(filter).sort({ batch: -1 }).limit(Number(limit)).skip(skip).lean(),
      Placement.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async create(data, photoFile) {
    if (photoFile) {
      const result = await uploadBuffer(photoFile.buffer, { folder: 'dccinfotech/placements' });
      data.photo = { url: result.secure_url, publicId: result.public_id };
    }
    return Placement.create(data);
  },

  async update(id, data, photoFile) {
    if (photoFile) {
      const result = await uploadBuffer(photoFile.buffer, { folder: 'dccinfotech/placements' });
      data.photo = { url: result.secure_url, publicId: result.public_id };
    }
    const p = await Placement.findByIdAndUpdate(id, data, { new: true });
    if (!p) throw new AppError('Placement not found', 404);
    return p;
  },

  async softDelete(id) {
    const p = await Placement.findByIdAndUpdate(id, { isPublished: false }, { new: true });
    if (!p) throw new AppError('Placement not found', 404);
    return p;
  },
};
