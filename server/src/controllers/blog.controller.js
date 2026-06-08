import { asyncHandler } from '../utils/asyncHandler.js';
import { BlogService } from '../services/blog.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const getBlogs       = asyncHandler(async (req, res) => {
  const result = await BlogService.getAll(req.query);
  res.json(successResponse('Blogs fetched', result.data, result.pagination));
});
export const getBlogBySlug  = asyncHandler(async (req, res) => {
  const blog = await BlogService.getBySlug(req.params.slug);
  res.json(successResponse('Blog fetched', blog));
});
export const createBlog     = asyncHandler(async (req, res) => {
  const blog = await BlogService.create(req.body, req.file);
  res.status(201).json(successResponse('Blog created', blog));
});
export const updateBlog     = asyncHandler(async (req, res) => {
  const blog = await BlogService.update(req.params.id, req.body, req.file);
  res.json(successResponse('Blog updated', blog));
});
export const togglePublish  = asyncHandler(async (req, res) => {
  const blog = await BlogService.togglePublish(req.params.id);
  res.json(successResponse(`Blog ${blog.isPublished ? 'published' : 'unpublished'}`, blog));
});
export const deleteBlog     = asyncHandler(async (req, res) => {
  await BlogService.softDelete(req.params.id);
  res.json(successResponse('Blog deleted'));
});
