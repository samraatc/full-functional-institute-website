import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import { parseJsonFields } from '../middleware/normalizeBody.middleware.js';
import { courseSchema } from '../validators/course.schema.js';
import {
  getCourses, getCourseBySlug, getCourseById,
  createCourse, updateCourse, toggleCourse, deleteCourse,
} from '../controllers/course.controller.js';

const router = Router();

router.get('/',         getCourses);
router.get('/:slug',    getCourseBySlug);

// Admin
router.post('/',            verifyToken, adminOnly, uploadImage.single('thumbnail'), parseJsonFields(['fees', 'modules', 'seoMeta']), validate(courseSchema), createCourse);
router.put('/:id',          verifyToken, adminOnly, uploadImage.single('thumbnail'), parseJsonFields(['fees', 'modules', 'seoMeta']), validate(courseSchema), updateCourse);
router.patch('/:id/toggle', verifyToken, adminOnly, toggleCourse);
router.delete('/:id',       verifyToken, adminOnly, deleteCourse);

export default router;
