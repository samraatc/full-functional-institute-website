import { asyncHandler } from '../utils/asyncHandler.js';
import { PlacementService } from '../services/placement.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const getPlacements   = asyncHandler(async (req, res) => {
  const result = await PlacementService.getAll(req.query);
  res.json(successResponse('Placements fetched', result.data, result.pagination));
});
export const createPlacement = asyncHandler(async (req, res) => {
  const p = await PlacementService.create(req.body, req.file);
  res.status(201).json(successResponse('Placement created', p));
});
export const updatePlacement = asyncHandler(async (req, res) => {
  const p = await PlacementService.update(req.params.id, req.body, req.file);
  res.json(successResponse('Placement updated', p));
});
export const deletePlacement = asyncHandler(async (req, res) => {
  await PlacementService.softDelete(req.params.id);
  res.json(successResponse('Placement deleted'));
});
