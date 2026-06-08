import { Contact } from '../models/Contact.model.js';
import { buildPagination } from '../utils/apiResponse.js';
import { AppError } from '../utils/AppError.js';
import { sendEnquiryNotification } from './email.service.js';
import { logger } from '../utils/logger.js';

export const ContactService = {
  async submit(data, ip) {
    const contact = await Contact.create({ ...data, ipAddress: ip });
    sendEnquiryNotification(contact).catch(() => {});
    logger.info('Contact enquiry received', { name: data.name, email: data.email });
    return contact;
  },

  async getAll({ page = 1, limit = 20, status, search }) {
    const filter = {};
    if (status) filter.status = status;
    if (search) filter.$or = [
      { name:  { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).limit(Number(limit)).skip(skip).lean(),
      Contact.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async updateStatus(id, status, userId) {
    const update = { status };
    if (status === 'replied') { update.repliedAt = new Date(); update.repliedBy = userId; }
    const contact = await Contact.findByIdAndUpdate(id, update, { new: true });
    if (!contact) throw new AppError('Contact not found', 404);
    return contact;
  },
};
