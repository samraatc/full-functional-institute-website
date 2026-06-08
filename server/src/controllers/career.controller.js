import { asyncHandler } from '../utils/asyncHandler.js';
import { CareerService } from '../services/career.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const getCareers    = asyncHandler(async (req, res) => {
  const data = await CareerService.getActive();
  res.json(successResponse('Careers fetched', data));
});
export const getAllCareers  = asyncHandler(async (req, res) => {
  const data = await CareerService.getAll();
  res.json(successResponse('Careers fetched', data));
});
export const applyCareer   = asyncHandler(async (req, res) => {
  const result = await CareerService.apply(req.params.id, req.body, req.file);
  res.status(201).json(successResponse(result.message));
});
export const createCareer  = asyncHandler(async (req, res) => {
  const c = await CareerService.create(req.body);
  res.status(201).json(successResponse('Career created', c));
});
export const updateCareer  = asyncHandler(async (req, res) => {
  const c = await CareerService.update(req.params.id, req.body);
  res.json(successResponse('Career updated', c));
});
