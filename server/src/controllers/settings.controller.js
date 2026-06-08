import { asyncHandler } from '../utils/asyncHandler.js';
import { SettingsService } from '../services/settings.service.js';
import { successResponse } from '../utils/apiResponse.js';
import { uploadBuffer } from '../services/upload.service.js';
import { AppError } from '../utils/AppError.js';

export const getPublicSettings = asyncHandler(async (req, res) => {
  const settings = await SettingsService.getPublic();
  res.json(successResponse('Settings fetched', settings));
});

export const getAllSettings = asyncHandler(async (req, res) => {
  const settings = await SettingsService.getAll();
  res.json(successResponse('Settings fetched', settings));
});

export const upsertSetting = asyncHandler(async (req, res) => {
  const { value, group } = req.body;
  const setting = await SettingsService.upsert(req.params.key, value, group);
  res.json(successResponse('Setting updated', setting));
});

/** Upload an image for use in site settings (e.g. director photo). Returns { url }. */
export const uploadSettingImage = asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError('No image provided', 400);
  const result = await uploadBuffer(req.file.buffer, { folder: 'dccinfotech/site' });
  res.json(successResponse('Image uploaded', { url: result.secure_url, publicId: result.public_id }));
});
