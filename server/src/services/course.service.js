import { Course } from '../models/Course.model.js';
import { AppError } from '../utils/AppError.js';
import { buildPagination } from '../utils/apiResponse.js';
import { uploadBuffer } from './upload.service.js';

const uploadThumb = async (file) => {
  const result = await uploadBuffer(file.buffer, {
    folder: 'dccinfotech/courses',
    transformation: [{ width: 800, height: 500, crop: 'fill', quality: 'auto' }],
  });
  return result.secure_url;
};

export const CourseService = {
  async getAll({ page = 1, limit = 12, category, isActive = true, isFeatured, search, sort = 'displayOrder' }) {
    const filter = {};
    if (isActive !== undefined) filter.isActive = isActive === 'true' || isActive === true;
    if (category && category !== 'all') filter.category = category;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === 'true' || isFeatured === true;
    if (search) filter.$text = { $search: search };

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Course.find(filter).sort(sort).limit(Number(limit)).skip(skip).lean(),
      Course.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async getBySlug(slug) {
    const course = await Course.findOne({ slug, isActive: true }).lean();
    if (!course) throw new AppError('Course not found', 404);
    return course;
  },

  async getById(id) {
    const course = await Course.findById(id).lean();
    if (!course) throw new AppError('Course not found', 404);
    return course;
  },

  async create(data, file) {
    if (file) data.thumbnail = await uploadThumb(file);
    return Course.create(data);
  },

  async update(id, data, file) {
    if (file) data.thumbnail = await uploadThumb(file);
    const course = await Course.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!course) throw new AppError('Course not found', 404);
    return course;
  },

  async toggle(id) {
    const course = await Course.findById(id);
    if (!course) throw new AppError('Course not found', 404);
    course.isActive = !course.isActive;
    return course.save();
  },

  async softDelete(id) {
    const course = await Course.findByIdAndUpdate(id, { isActive: false }, { new: true });
    if (!course) throw new AppError('Course not found', 404);
    return course;
  },
};
