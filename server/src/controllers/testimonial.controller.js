import { asyncHandler } from '../utils/asyncHandler.js';
import { TestimonialService } from '../services/testimonial.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const getTestimonials  = asyncHandler(async (req, res) => {
  const data = await TestimonialService.getAll();
  res.json(successResponse('Testimonials fetched', data));
});
export const createTestimonial = asyncHandler(async (req, res) => {
  const t = await TestimonialService.create(req.body, req.file);
  res.status(201).json(successResponse('Testimonial created', t));
});
export const updateTestimonial = asyncHandler(async (req, res) => {
  const t = await TestimonialService.update(req.params.id, req.body, req.file);
  res.json(successResponse('Testimonial updated', t));
});
