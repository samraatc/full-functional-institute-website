import { asyncHandler } from '../utils/asyncHandler.js';
import { CourseService } from '../services/course.service.js';
import { successResponse } from '../utils/apiResponse.js';
import { logger } from '../utils/logger.js';

export const getCourses = asyncHandler(async (req, res) => {
  const result = await CourseService.getAll(req.query);
  res.json(successResponse('Courses fetched', result.data, result.pagination));
});

export const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await CourseService.getBySlug(req.params.slug);
  res.json(successResponse('Course fetched', course));
});

export const getCourseById = asyncHandler(async (req, res) => {
  const course = await CourseService.getById(req.params.id);
  res.json(successResponse('Course fetched', course));
});

export const createCourse = asyncHandler(async (req, res) => {
  const course = await CourseService.create(req.body, req.file);
  logger.info('Course created', { id: course._id, slug: course.slug });
  res.status(201).json(successResponse('Course created', course));
});

export const updateCourse = asyncHandler(async (req, res) => {
  const course = await CourseService.update(req.params.id, req.body, req.file);
  res.json(successResponse('Course updated', course));
});

export const toggleCourse = asyncHandler(async (req, res) => {
  const course = await CourseService.toggle(req.params.id);
  res.json(successResponse(`Course ${course.isActive ? 'activated' : 'deactivated'}`, course));
});

export const deleteCourse = asyncHandler(async (req, res) => {
  await CourseService.softDelete(req.params.id);
  res.json(successResponse('Course deleted'));
});
