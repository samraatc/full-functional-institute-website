import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { upload } from '../middleware/upload.middleware.js';
import { getCareers, getAllCareers, applyCareer, createCareer, updateCareer } from '../controllers/career.controller.js';

const router = Router();

router.get('/',                getCareers);
router.post('/:id/apply',      upload.single('resume'), applyCareer);
router.get('/all',             verifyToken, adminOnly, getAllCareers);
router.post('/',               verifyToken, adminOnly, createCareer);
router.put('/:id',             verifyToken, adminOnly, updateCareer);

export default router;
