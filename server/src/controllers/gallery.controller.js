import { asyncHandler } from '../utils/asyncHandler.js';
import { GalleryService } from '../services/gallery.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const getGallery    = asyncHandler(async (req, res) => {
  const result = await GalleryService.getAll(req.query);
  res.json(successResponse('Gallery fetched', result.data, result.pagination));
});
export const uploadImage   = asyncHandler(async (req, res) => {
  const item = await GalleryService.upload(req.file, req.body);
  res.status(201).json(successResponse('Image uploaded', item));
});
export const updateGallery = asyncHandler(async (req, res) => {
  const item = await GalleryService.update(req.params.id, req.body);
  res.json(successResponse('Image updated', item));
});
export const deleteGallery = asyncHandler(async (req, res) => {
  await GalleryService.softDelete(req.params.id);
  res.json(successResponse('Image deleted'));
});
