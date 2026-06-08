import { Franchise } from '../models/Franchise.model.js';
import { AppError } from '../utils/AppError.js';
import { buildPagination } from '../utils/apiResponse.js';
import { sendFranchiseNotification } from './email.service.js';
import { logger } from '../utils/logger.js';

export const FranchiseService = {
  async apply(data) {
    const existing = await Franchise.findOne({ email: data.email }).lean();
    if (existing) throw new AppError('An application with this email already exists', 409);
    const franchise = await Franchise.create(data);
    sendFranchiseNotification(franchise).catch(() => {});
    logger.info('Franchise application', { orgName: data.orgName, district: data.district });
    return franchise;
  },

  async getAll({ page = 1, limit = 20, status }) {
    const filter = {};
    if (status) filter.status = status;
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Franchise.find(filter).sort({ createdAt: -1 }).limit(Number(limit)).skip(skip).lean(),
      Franchise.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async getCentres() {
    return Franchise.find({ isActive: true, status: 'approved' })
      .select('orgName district state centreCode coordinates')
      .lean();
  },

  async verifyByCode(centreCode) {
    const centre = await Franchise.findOne({ centreCode, isActive: true }).lean();
    if (!centre) throw new AppError('Centre not found', 404);
    return centre;
  },

  async approve(id, userId) {
    const year  = new Date().getFullYear();
    const count = await Franchise.countDocuments({ status: 'approved' });
    const centreCode = `DCC-${year}-${String(count + 1).padStart(3, '0')}`;
    const franchise  = await Franchise.findByIdAndUpdate(
      id,
      { status: 'approved', isActive: true, isVerified: true, centreCode, approvedBy: userId, approvedAt: new Date() },
      { new: true }
    );
    if (!franchise) throw new AppError('Franchise not found', 404);
    return franchise;
  },
};
