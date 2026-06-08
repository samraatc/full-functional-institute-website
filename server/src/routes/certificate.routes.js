import { Router } from 'express';
import { verifyToken, adminOnly } from '../middleware/auth.middleware.js';
import {
  verifyCertificate, issueCertificate, getCertificates, revokeCertificate,
} from '../controllers/certificate.controller.js';

const router = Router();

router.get('/verify/:certNo', verifyCertificate);

// Admin
router.post('/',              verifyToken, adminOnly, issueCertificate);
router.get('/',               verifyToken, adminOnly, getCertificates);
router.patch('/:id/revoke',   verifyToken, adminOnly, revokeCertificate);

export default router;
