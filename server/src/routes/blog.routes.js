import { Router } from 'express';
import { verifyToken, editorUp } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import { parseJsonFields } from '../middleware/normalizeBody.middleware.js';
import { blogSchema } from '../validators/blog.schema.js';
import { getBlogs, getBlogBySlug, createBlog, updateBlog, togglePublish, deleteBlog } from '../controllers/blog.controller.js';

const router = Router();

router.get('/',              getBlogs);
router.get('/:slug',         getBlogBySlug);
router.post('/',             verifyToken, editorUp, uploadImage.single('thumbnail'), parseJsonFields(['tags', 'seoMeta']), validate(blogSchema), createBlog);
router.put('/:id',           verifyToken, editorUp, uploadImage.single('thumbnail'), parseJsonFields(['tags', 'seoMeta']), validate(blogSchema), updateBlog);
router.patch('/:id/publish', verifyToken, editorUp, togglePublish);
router.delete('/:id',        verifyToken, editorUp, deleteBlog);

export default router;
