/**
 * Dynamic XML sitemap — GET /api/sitemap
 * Returns all active course slugs + published blog slugs.
 * Vercel can rewrite /sitemap.xml to this endpoint, or you can serve
 * the static file from client/public/sitemap.xml and regenerate periodically.
 */
import { Router } from 'express';
import { Course } from '../models/Course.model.js';
import { Blog }   from '../models/Blog.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
const BASE_URL = process.env.CLIENT_URL || 'https://www.dccinfotech.com';

const STATIC_PAGES = [
  { loc: '/',          priority: '1.0', changefreq: 'weekly'  },
  { loc: '/courses',   priority: '0.9', changefreq: 'weekly'  },
  { loc: '/admission', priority: '0.9', changefreq: 'monthly' },
  { loc: '/about',     priority: '0.7', changefreq: 'monthly' },
  { loc: '/contact',   priority: '0.8', changefreq: 'monthly' },
  { loc: '/placement', priority: '0.7', changefreq: 'monthly' },
  { loc: '/gallery',   priority: '0.6', changefreq: 'monthly' },
  { loc: '/franchise', priority: '0.7', changefreq: 'monthly' },
  { loc: '/blog',      priority: '0.8', changefreq: 'weekly'  },
  { loc: '/careers',   priority: '0.5', changefreq: 'monthly' },
];

router.get('/', asyncHandler(async (req, res) => {
  const [courses, blogs] = await Promise.all([
    Course.find({ isActive: true }).select('slug updatedAt').lean(),
    Blog.find({ isPublished: true }).select('slug updatedAt').lean(),
  ]);

  const urlEntries = [
    // Static pages
    ...STATIC_PAGES.map(({ loc, priority, changefreq }) => `
  <url>
    <loc>${BASE_URL}${loc}</loc>
    <priority>${priority}</priority>
    <changefreq>${changefreq}</changefreq>
  </url>`),

    // Course pages
    ...courses.map((c) => `
  <url>
    <loc>${BASE_URL}/courses/${c.slug}</loc>
    <lastmod>${new Date(c.updatedAt).toISOString().split('T')[0]}</lastmod>
    <priority>0.8</priority>
    <changefreq>monthly</changefreq>
  </url>`),

    // Blog posts
    ...blogs.map((b) => `
  <url>
    <loc>${BASE_URL}/blog/${b.slug}</loc>
    <lastmod>${new Date(b.updatedAt).toISOString().split('T')[0]}</lastmod>
    <priority>0.7</priority>
    <changefreq>monthly</changefreq>
  </url>`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, max-age=3600'); // 1-hour cache
  res.send(xml);
}));

export default router;
