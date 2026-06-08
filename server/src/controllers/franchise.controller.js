import { asyncHandler } from '../utils/asyncHandler.js';
import { FranchiseService } from '../services/franchise.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const applyFranchise  = asyncHandler(async (req, res) => {
  const f = await FranchiseService.apply(req.body);
  res.status(201).json(successResponse('Application submitted successfully', { _id: f._id }));
});
export const getFranchises   = asyncHandler(async (req, res) => {
  const result = await FranchiseService.getAll(req.query);
  res.json(successResponse('Franchises fetched', result.data, result.pagination));
});
export const getCentres      = asyncHandler(async (req, res) => {
  const centres = await FranchiseService.getCentres();
  res.json(successResponse('Centres fetched', centres));
});
export const verifyCentre    = asyncHandler(async (req, res) => {
  const centre = await FranchiseService.verifyByCode(req.params.code);
  res.json(successResponse('Centre verified', centre));
});
export const approveFranchise = asyncHandler(async (req, res) => {
  const f = await FranchiseService.approve(req.params.id, req.user._id);
  res.json(successResponse('Franchise approved', f));
});
