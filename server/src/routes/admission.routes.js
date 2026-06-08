import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { upload } from '../middleware/upload.middleware.js';
import { admissionSchema, admissionStatusSchema } from '../validators/admission.schema.js';
import {
  submitAdmission, verifyAdmission,
  getAdmissions, updateAdmissionStatus,
} from '../controllers/admission.controller.js';

const router = Router();

const admissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many admission attempts. Try again in an hour.' },
});

// Public
router.post(
  '/',
  admissionLimiter,
  upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'idProof', maxCount: 1 }]),
  validate(admissionSchema),
  submitAdmission
);
router.get('/verify/:regNo', verifyAdmission);

// Admin
router.get('/',         verifyToken, adminOnly, getAdmissions);
router.patch('/:id/status', verifyToken, adminOnly, validate(admissionStatusSchema), updateAdmissionStatus);

export default router;
