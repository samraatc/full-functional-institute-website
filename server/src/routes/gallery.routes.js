import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { uploadImage as uploadMw } from '../middleware/upload.middleware.js';
import { getGallery, uploadImage, updateGallery, deleteGallery } from '../controllers/gallery.controller.js';

const router = Router();

router.get('/',       getGallery);
router.post('/',      verifyToken, adminOnly, uploadMw.single('image'), uploadImage);
router.patch('/:id',  verifyToken, adminOnly, updateGallery);
router.delete('/:id', verifyToken, adminOnly, deleteGallery);

export default router;
