import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { franchiseSchema } from '../validators/franchise.schema.js';
import { applyFranchise, getFranchises, getCentres, verifyCentre, approveFranchise } from '../controllers/franchise.controller.js';

const router = Router();

const franchiseLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 3 });

router.post('/apply',           franchiseLimiter, validate(franchiseSchema), applyFranchise);
router.get('/centres',          getCentres);
router.get('/verify/:code',     verifyCentre);
router.get('/',                 verifyToken, adminOnly, getFranchises);
router.patch('/:id/approve',    verifyToken, adminOnly, approveFranchise);

export default router;
