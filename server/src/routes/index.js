import { Router } from 'express';
import mongoose from 'mongoose';
import authRoutes        from './auth.routes.js';
import courseRoutes      from './course.routes.js';
import admissionRoutes   from './admission.routes.js';
import certificateRoutes from './certificate.routes.js';
import blogRoutes        from './blog.routes.js';
import contactRoutes     from './contact.routes.js';
import galleryRoutes     from './gallery.routes.js';
import franchiseRoutes   from './franchise.routes.js';
import placementRoutes   from './placement.routes.js';
import testimonialRoutes from './testimonial.routes.js';
import careerRoutes      from './career.routes.js';
import settingsRoutes    from './settings.routes.js';
import collaborationRoutes from './collaboration.routes.js';
import sitemapRoutes     from './sitemap.routes.js';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const db = dbState === 1 ? 'connected' : dbState === 2 ? 'connecting' : 'disconnected';
  res.json({
    success: true,
    status: 'ok',
    db,
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// All resource routes
router.use('/auth',         authRoutes);
router.use('/courses',      courseRoutes);
router.use('/admissions',   admissionRoutes);
router.use('/certificates', certificateRoutes);
router.use('/blogs',        blogRoutes);
router.use('/contacts',     contactRoutes);
router.use('/gallery',      galleryRoutes);
router.use('/franchise',    franchiseRoutes);
router.use('/placements',   placementRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/careers',      careerRoutes);
router.use('/settings',     settingsRoutes);
router.use('/collaborations', collaborationRoutes);
router.use('/sitemap',      sitemapRoutes);

export default router;
