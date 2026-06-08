import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import { getTestimonials, createTestimonial, updateTestimonial } from '../controllers/testimonial.controller.js';

const router = Router();

router.get('/',      getTestimonials);
router.post('/',     verifyToken, adminOnly, uploadImage.single('photo'), createTestimonial);
router.patch('/:id', verifyToken, adminOnly, uploadImage.single('photo'), updateTestimonial);

export default router;
