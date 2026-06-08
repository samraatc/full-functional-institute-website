import { asyncHandler } from '../utils/asyncHandler.js';
import { CollaborationService } from '../services/collaboration.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const getCollaborations    = asyncHandler(async (req, res) => {
  const data = await CollaborationService.getActive();
  res.json(successResponse('Collaborations fetched', data));
});
export const getAllCollaborations = asyncHandler(async (req, res) => {
  const data = await CollaborationService.getAll();
  res.json(successResponse('Collaborations fetched', data));
});
export const createCollaboration  = asyncHandler(async (req, res) => {
  const item = await CollaborationService.create(req.body, req.file);
  res.status(201).json(successResponse('Collaboration created', item));
});
export const updateCollaboration  = asyncHandler(async (req, res) => {
  const item = await CollaborationService.update(req.params.id, req.body, req.file);
  res.json(successResponse('Collaboration updated', item));
});
export const deleteCollaboration  = asyncHandler(async (req, res) => {
  await CollaborationService.remove(req.params.id);
  res.json(successResponse('Collaboration deleted'));
});
