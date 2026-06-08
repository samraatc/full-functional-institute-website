import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import { getPublicSettings, getAllSettings, upsertSetting, uploadSettingImage } from '../controllers/settings.controller.js';

const router = Router();

router.get('/public',  getPublicSettings);
router.get('/',        verifyToken, adminOnly, getAllSettings);
router.post('/upload', verifyToken, adminOnly, uploadImage.single('image'), uploadSettingImage);
router.put('/:key',    verifyToken, adminOnly, upsertSetting);

export default router;
