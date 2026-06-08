import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { contactSchema } from '../validators/contact.schema.js';
import { submitContact, getContacts, updateContactStatus } from '../controllers/contact.controller.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 3,
  message: { success: false, message: 'Too many requests. Please wait a minute.' },
});

router.post('/', contactLimiter, validate(contactSchema), submitContact);
router.get('/', verifyToken, adminOnly, getContacts);
router.patch('/:id/status', verifyToken, adminOnly, updateContactStatus);

export default router;
