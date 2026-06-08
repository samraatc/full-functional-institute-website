import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import {
  getCollaborations, getAllCollaborations,
  createCollaboration, updateCollaboration, deleteCollaboration,
} from '../controllers/collaboration.controller.js';

const router = Router();

router.get('/',      getCollaborations);
router.get('/all',   verifyToken, adminOnly, getAllCollaborations);
router.post('/',     verifyToken, adminOnly, uploadImage.single('logo'), createCollaboration);
router.put('/:id',   verifyToken, adminOnly, uploadImage.single('logo'), updateCollaboration);
router.delete('/:id', verifyToken, adminOnly, deleteCollaboration);

export default router;
