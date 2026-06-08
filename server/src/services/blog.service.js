import { Blog } from '../models/Blog.model.js';
import { AppError } from '../utils/AppError.js';
import { buildPagination } from '../utils/apiResponse.js';
import { uploadBuffer, deleteFile } from './upload.service.js';

export const BlogService = {
  async getAll({ page = 1, limit = 9, category, tag, search, sort = '-publishedAt' }) {
    const filter = { isPublished: true };
    if (category) filter.category = category;
    if (tag) filter.tags = tag;
    if (search) filter.$text = { $search: search };

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Blog.find(filter).sort(sort).select('-content').limit(Number(limit)).skip(skip).lean(),
      Blog.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async getBySlug(slug) {
    const blog = await Blog.findOneAndUpdate(
      { slug, isPublished: true },
      { $inc: { viewCount: 1 } },
      { new: true }
    ).lean();
    if (!blog) throw new AppError('Blog post not found', 404);
    return blog;
  },

  async create(data, thumbnailFile) {
    if (thumbnailFile) {
      const result = await uploadBuffer(thumbnailFile.buffer, {
        folder: 'dccinfotech/blogs',
        transformation: [{ width: 1200, height: 630, crop: 'fill', quality: 'auto' }],
      });
      data.thumbnail = { url: result.secure_url, publicId: result.public_id, alt: data.title };
    }
    if (data.isPublished) data.publishedAt = new Date();
    return Blog.create(data);
  },

  async update(id, data, thumbnailFile) {
    if (thumbnailFile) {
      const existing = await Blog.findById(id).select('thumbnail').lean();
      if (existing?.thumbnail?.publicId) await deleteFile(existing.thumbnail.publicId);
      const result = await uploadBuffer(thumbnailFile.buffer, { folder: 'dccinfotech/blogs' });
      data.thumbnail = { url: result.secure_url, publicId: result.public_id, alt: data.title };
    }
    const blog = await Blog.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!blog) throw new AppError('Blog not found', 404);
    return blog;
  },

  async togglePublish(id) {
    const blog = await Blog.findById(id);
    if (!blog) throw new AppError('Blog not found', 404);
    blog.isPublished = !blog.isPublished;
    if (blog.isPublished && !blog.publishedAt) blog.publishedAt = new Date();
    return blog.save();
  },

  async softDelete(id) {
    const blog = await Blog.findByIdAndUpdate(id, { isPublished: false }, { new: true });
    if (!blog) throw new AppError('Blog not found', 404);
    return blog;
  },
};
