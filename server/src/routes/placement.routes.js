import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import { getPlacements, createPlacement, updatePlacement, deletePlacement } from '../controllers/placement.controller.js';

const router = Router();

router.get('/',       getPlacements);
router.post('/',      verifyToken, adminOnly, uploadImage.single('photo'), createPlacement);
router.put('/:id',    verifyToken, adminOnly, uploadImage.single('photo'), updatePlacement);
router.delete('/:id', verifyToken, adminOnly, deletePlacement);

export default router;
