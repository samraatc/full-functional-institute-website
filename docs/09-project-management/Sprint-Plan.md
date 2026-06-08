# Sprint Plan
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Sprint Length:** 2 Weeks | **Date:** June 2026  

---

## Sprint Overview

| Sprint | Weeks | Phase | Focus |
|--------|-------|-------|-------|
| Sprint 1 | 1–2 | Phase 1 | Foundation, scaffolding, design system |
| Sprint 2 | 3–4 | Phase 2 | Backend models + auth + core APIs |
| Sprint 3 | 5 | Phase 2 | Remaining APIs + tests |
| Sprint 4 | 6–7 | Phase 3 | Public site — layout + home + about |
| Sprint 5 | 8–9 | Phase 3 | Public site — courses + admission + cert + placement |
| Sprint 6 | 10–11 | Phase 4 | Admin layout + dashboard + course/admission mgmt |
| Sprint 7 | 12 | Phase 4 | Admin — certificate, blog, gallery, remaining |
| Sprint 8 | 13–14 | Phase 5 | Integrations — email, QR, PDF, GA4, WhatsApp |
| Sprint 9 | 15–16 | Phase 6 | Testing, QA, UAT, bug fixes |
| Sprint 10 | 17–18 | Phase 7 | Deployment, go-live, training |

---

## Sprint 1 — Foundation (Weeks 1–2)
**Story Points:** 34 | **Team:** Dev Lead + Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S1-01 | Monorepo scaffold with client/, admin/, server/, shared/ | 3 | Dev Lead | |
| S1-02 | GitHub repo, branch protection, .gitignore, .env.example | 2 | Dev Lead | |
| S1-03 | ESLint + Prettier config all packages | 2 | Dev Lead | |
| S1-04 | Vite + React 18 setup for client/ | 2 | Frontend Dev | |
| S1-05 | Vite + React 18 setup for admin/ | 2 | Frontend Dev | |
| S1-06 | Node.js + Express base app with health endpoint | 3 | Dev Lead | |
| S1-07 | MongoDB Atlas cluster + Mongoose connection + env config startup check | 3 | Dev Lead | |
| S1-08 | Tailwind custom config — neumorphism tokens, color palette, shadow tokens | 3 | Frontend Dev | |
| S1-09 | GitHub Actions: test + deploy workflows (client, admin, server) | 3 | Dev Lead | |
| S1-10 | Vercel projects linked to GitHub for client + admin | 2 | Dev Lead | |
| S1-11 | DigitalOcean VPS — Nginx + PM2 + Node.js 20 + SSL (3 subdomains) | 5 | Dev Lead | |
| S1-12 | UptimeRobot monitors x3 | 1 | Dev Lead | |
| S1-13 | Base UI components: Button, Card, Input, Skeleton, Toast | 3 | Frontend Dev | |

**Definition of Done:** All deploys work; CI green; health endpoint returns 200; neumorphic components render

---

## Sprint 2 — Core API (Weeks 3–4)
**Story Points:** 38 | **Team:** Dev Lead + Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S2-01 | User model + bcrypt password hashing | 2 | Dev Lead | |
| S2-02 | JWT auth: login, refresh token (httpOnly cookie), logout | 5 | Dev Lead | |
| S2-03 | Auth middleware (verifyToken) + role middleware (requireRole) | 3 | Dev Lead | |
| S2-04 | Security middleware stack: Helmet, CORS, rate-limit, sanitize, xss, hpp | 3 | Dev Lead | |
| S2-05 | Course model + CRUD routes + slug auto-gen + filter | 4 | Dev Lead | |
| S2-06 | Admission model + submit (regNo gen) + verify + admin list | 5 | Dev Lead | |
| S2-07 | Blog model + CRUD + publish/draft | 3 | Dev Lead | |
| S2-08 | Contact model + submit + admin inbox | 3 | Dev Lead | |
| S2-09 | Multer + Cloudinary upload pipeline (memoryStorage → upload_stream) | 4 | Dev Lead | |
| S2-10 | Winston logger + Morgan HTTP access + asyncHandler wrapper | 3 | Dev Lead | |
| S2-11 | Standard API response envelope + global error handler | 2 | Dev Lead | |
| S2-12 | Framer Motion variants library: page, stagger, modal, sidebar, gestures | 3 | Frontend Dev | |

**Definition of Done:** Auth flow tested via Postman; course + admission APIs working; file upload to Cloudinary working

---

## Sprint 3 — Remaining APIs (Week 5)
**Story Points:** 26 | **Team:** Dev Lead

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S3-01 | Certificate model + issue (certNo gen) + verify + revoke | 4 | Dev Lead | |
| S3-02 | Franchise model + apply + approve + centre list + verify | 4 | Dev Lead | |
| S3-03 | Gallery model + Cloudinary upload + delete (removes from Cloudinary) | 3 | Dev Lead | |
| S3-04 | Placement model + student list + resume submit | 2 | Dev Lead | |
| S3-05 | Testimonial model + admin approve + reorder | 2 | Dev Lead | |
| S3-06 | Career model + job listing + apply | 2 | Dev Lead | |
| S3-07 | Settings model + get public + admin CRUD | 2 | Dev Lead | |
| S3-08 | Nodemailer email service: admission confirm + enquiry notify templates | 3 | Dev Lead | |
| S3-09 | API integration tests (Supertest) — all routes covered | 4 | Dev Lead | |

**Definition of Done:** All 35 endpoints respond correctly; email templates send; Postman collection complete

---

## Sprint 4 — Frontend: Layout + Home + About (Weeks 6–7)
**Story Points:** 40 | **Team:** Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S4-01 | AppRoutes: lazy routes + AnimatePresence page transitions | 3 | Frontend Dev | |
| S4-02 | Sticky floating header: transparent→solid on scroll, backdrop blur | 3 | Frontend Dev | |
| S4-03 | Mega Menu: Courses multi-column dropdown with AnimatePresence | 4 | Frontend Dev | |
| S4-04 | Mobile drawer nav: slide-in Framer Motion | 3 | Frontend Dev | |
| S4-05 | Footer + WhatsApp CTA floating button | 2 | Frontend Dev | |
| S4-06 | HeroSection: Spline 3D (lazy) + parallax scroll effect | 5 | Frontend Dev | |
| S4-07 | Stats counter with Intersection Observer + count-up animation | 3 | Frontend Dev | |
| S4-08 | Featured courses grid: staggerChildren + whileHover cards | 3 | Frontend Dev | |
| S4-09 | Testimonial Swiper carousel (auto-play + mobile swipe) | 3 | Frontend Dev | |
| S4-10 | Blog preview section (3 latest posts) | 2 | Frontend Dev | |
| S4-11 | Quick-action CTA bar | 2 | Frontend Dev | |
| S4-12 | Announcement bar (settings-driven, dismissible) | 2 | Frontend Dev | |
| S4-13 | About Us page (4 sub-pages: About, Mission, Director, Message) | 5 | Frontend Dev | |

**Definition of Done:** Home page scores ≥ 80 on Lighthouse mobile; Spline loads or falls back gracefully

---

## Sprint 5 — Frontend: Courses, Admission, Cert, Placement, Franchise, Blog (Weeks 8–9)
**Story Points:** 46 | **Team:** Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S5-01 | Course listing: filter tabs + RTK Query + stagger grid | 4 | Frontend Dev | |
| S5-02 | Course detail: layoutId shared transition + modules list + enrol CTA | 4 | Frontend Dev | |
| S5-03 | Admission multi-step form: RHF + Zod + file upload + skeleton loader | 6 | Frontend Dev | |
| S5-04 | Admission verify: search by regNo + result card | 2 | Frontend Dev | |
| S5-05 | Certificate verify: certNo + QR-friendly URL + Valid/Invalid states | 3 | Frontend Dev | |
| S5-06 | Placement: student table (search/filter) + resume upload form | 3 | Frontend Dev | |
| S5-07 | Franchise overview + application form + Google Maps centre locator | 5 | Frontend Dev | |
| S5-08 | Blog listing: AOS cards + category filter + search bar | 3 | Frontend Dev | |
| S5-09 | Blog article: TOC + related posts + social share + JSON-LD | 3 | Frontend Dev | |
| S5-10 | Gallery: category filter + Intersection Observer lazy load + lightbox | 4 | Frontend Dev | |
| S5-11 | Contact: form + Google Maps embed + toast + email trigger | 3 | Frontend Dev | |
| S5-12 | Results, Facilities, Career, 404 pages | 3 | Frontend Dev | |
| S5-13 | SEO: react-helmet-async on all pages + JSON-LD schemas | 3 | Frontend Dev | |

**Definition of Done:** All 26 pages rendering on staging; mobile QA passed; RTK Query caching working

---

## Sprint 6 — Admin: Layout, Dashboard, Course + Admission (Weeks 10–11)
**Story Points:** 38 | **Team:** Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S6-01 | Admin ProtectedRoute + JWT auth context | 2 | Frontend Dev | |
| S6-02 | Login page: form + error toast + rate limit message | 3 | Frontend Dev | |
| S6-03 | Collapsible sidebar: motion.aside variants (expanded/collapsed) + label fade | 4 | Frontend Dev | |
| S6-04 | Admin topbar: breadcrumb + user menu + logout | 2 | Frontend Dev | |
| S6-05 | Dashboard: 4 stats cards + Recharts line + pie chart + activity feed | 5 | Frontend Dev | |
| S6-06 | RTK Query adminApi: all endpoints with auth headers + tag invalidation | 3 | Frontend Dev | |
| S6-07 | Course table: search + sort + active toggle + reorder drag | 4 | Frontend Dev | |
| S6-08 | Course add/edit form: all fields + Cloudinary thumbnail upload | 4 | Frontend Dev | |
| S6-09 | Admission table: search + filter by status/course + status update dropdown | 4 | Frontend Dev | |
| S6-10 | Admission detail modal: AnimatePresence spring modal + documents view | 4 | Frontend Dev | |
| S6-11 | Admin skeleton loaders on all data-fetched sections | 3 | Frontend Dev | |

---

## Sprint 7 — Admin: Certificates, Blog, Gallery, Remaining (Week 12)
**Story Points:** 32 | **Team:** Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S7-01 | Certificate issue form + QR display + PDF print button | 4 | Frontend Dev | |
| S7-02 | Blog editor: React Quill + featured image + SEO meta + publish/draft | 5 | Frontend Dev | |
| S7-03 | Enquiry inbox: unread badge + status update + email reply trigger | 3 | Frontend Dev | |
| S7-04 | Gallery: React Dropzone drag-drop + Cloudinary upload + delete | 4 | Frontend Dev | |
| S7-05 | Testimonial: approve + drag reorder (whileDrag) + activate toggle | 3 | Frontend Dev | |
| S7-06 | Placement + Franchise + Career management pages | 5 | Frontend Dev | |
| S7-07 | Site settings form: all fields + save to API | 3 | Frontend Dev | |
| S7-08 | User management: create + deactivate + role assign (superadmin only) | 3 | Frontend Dev | |
| S7-09 | Stagger animations on all admin tables (rows animate in sequentially) | 2 | Frontend Dev | |

---

## Sprint 8 — Integrations (Weeks 13–14)
**Story Points:** 28 | **Team:** Dev Lead + Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S8-01 | Email HTML templates: admission confirm, cert issued, enquiry reply | 4 | Dev Lead | |
| S8-02 | QR code PNG generation on certificate issuance (qrcode pkg) | 3 | Dev Lead | |
| S8-03 | PDF certificate generation (pdfkit) — A4 print-ready | 4 | Dev Lead | |
| S8-04 | GA4 event tracking: admission, cert verify, enquiry, WhatsApp, course view | 3 | Frontend Dev | |
| S8-05 | Newsletter subscription endpoint + UI component | 3 | Dev Lead | |
| S8-06 | Announcement bar (settings-controlled, dismissible with localStorage) | 2 | Frontend Dev | |
| S8-07 | sitemap.xml auto-gen from routes at build time | 2 | Frontend Dev | |
| S8-08 | Back-to-top button (scroll-triggered, Framer Motion fade) | 1 | Frontend Dev | |
| S8-09 | prefers-reduced-motion — disable all animations | 2 | Frontend Dev | |
| S8-10 | GSAP ScrollTrigger sticky section — About / milestone storytelling | 4 | Frontend Dev | |

---

## Sprint 9 — Testing & QA (Weeks 15–16)
**Story Points:** 30 | **Team:** QA + Dev Lead + Frontend Dev

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S9-01 | Unit tests: API utilities (Vitest) | 3 | Dev Lead | |
| S9-02 | Unit tests: React components (RTL + Vitest) | 3 | Frontend Dev | |
| S9-03 | Supertest integration tests: all 35 API endpoints | 5 | Dev Lead | |
| S9-04 | Playwright E2E: 5 critical paths | 4 | QA | |
| S9-05 | axe-core accessibility audit: all pages, zero critical violations | 3 | QA | |
| S9-06 | Cross-browser QA: Chrome, Firefox, Safari, Edge | 3 | QA | |
| S9-07 | Mobile device QA: 375px + 768px (real devices or BrowserStack) | 3 | QA | |
| S9-08 | Lighthouse CI: Home, Courses, Contact — score ≥ 80 mobile | 2 | QA | |
| S9-09 | Security audit checklist (Security-Audit.md) | 2 | Dev Lead | |
| S9-10 | UAT session with admin staff; bug fixes from UAT | 2 | QA + Dev Lead | |

---

## Sprint 10 — Deployment & Go-Live (Weeks 17–18)
**Story Points:** 20 | **Team:** Dev Lead

| # | Story | Points | Owner | Status |
|---|-------|--------|-------|--------|
| S10-01 | Production .env setup on VPS + Vercel | 2 | Dev Lead | |
| S10-02 | Final production deploy (Vercel + PM2) | 3 | Dev Lead | |
| S10-03 | DNS cutover — update A records | 2 | Dev Lead | |
| S10-04 | SSL verification all 3 subdomains | 1 | Dev Lead | |
| S10-05 | Production smoke test (all critical paths) | 3 | QA | |
| S10-06 | MongoDB Atlas: alerts + backup confirm | 1 | Dev Lead | |
| S10-07 | Admin staff training session (recorded Loom video) | 2 | Dev Lead | |
| S10-08 | Knowledge transfer: .env, deployment guide, admin guide | 2 | Dev Lead | |
| S10-09 | WordPress backup archived (not deleted for 30 days) | 1 | Dev Lead | |
| S10-10 | Go-live sign-off from Director | 1 | Dev Lead | |

---

## Velocity & Estimation

| Sprint | Points | Duration | Avg/Day |
|--------|--------|---------|---------|
| S1 | 34 | 2 weeks | 3.4 |
| S2 | 38 | 2 weeks | 3.8 |
| S3 | 26 | 1 week | 5.2 |
| S4 | 40 | 2 weeks | 4.0 |
| S5 | 46 | 2 weeks | 4.6 |
| S6 | 38 | 2 weeks | 3.8 |
| S7 | 32 | 1 week | 6.4 |
| S8 | 28 | 2 weeks | 2.8 |
| S9 | 30 | 2 weeks | 3.0 |
| S10| 20 | 2 weeks | 2.0 |
| **Total** | **332** | **18 weeks** | **3.7** |
