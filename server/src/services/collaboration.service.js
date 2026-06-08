import { Collaboration } from '../models/Collaboration.model.js';
import { AppError } from '../utils/AppError.js';
import { uploadBuffer } from './upload.service.js';

const uploadLogo = async (file) => {
  const result = await uploadBuffer(file.buffer, {
    folder: 'dccinfotech/collaborations',
    transformation: [{ width: 400, crop: 'limit', quality: 'auto' }],
  });
  return { logoUrl: result.secure_url, publicId: result.public_id };
};

export const CollaborationService = {
  async getActive() {
    return Collaboration.find({ isActive: true }).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },
  async getAll() {
    return Collaboration.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  },
  async create(data, file) {
    if (file) Object.assign(data, await uploadLogo(file));
    return Collaboration.create(data);
  },
  async update(id, data, file) {
    if (file) Object.assign(data, await uploadLogo(file));
    const item = await Collaboration.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!item) throw new AppError('Collaboration not found', 404);
    return item;
  },
  async remove(id) {
    const item = await Collaboration.findByIdAndDelete(id);
    if (!item) throw new AppError('Collaboration not found', 404);
    return item;
  },
};
