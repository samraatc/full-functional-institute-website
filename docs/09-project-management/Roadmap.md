# Project Roadmap
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  
**Total Duration:** 18 Weeks (4.5 Months)

---

## 1. Roadmap Overview

```
WEEK  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18
      ├──────────┤
Ph 1  │Foundation│
      └──────────┘
               ├──────────────┤
Ph 2           │  Backend API  │
               └──────────────┘
                              ├────────────────────┤
Ph 3                          │  Frontend (Public)  │
                              └────────────────────┘
                                                ├──────────┤
Ph 4                                            │  Admin   │
                                                └──────────┘
                                                         ├────┤
Ph 5                                                     │Intg│
                                                         └────┘
                                                              ├────┤
Ph 6                                                          │ QA │
                                                              └────┘
                                                                  ├────┤
Ph 7                                                              │Dep │
                                                                  └────┘
```

---

## 2. Phase Breakdown

### Phase 1 — Foundation & Setup (Weeks 1–2)

**Goal:** Project skeleton, dev environment, CI/CD, design system

| Task | Week | Owner |
|------|------|-------|
| Monorepo scaffold: client/, admin/, server/, shared/, docs/ | 1 | Dev Lead |
| GitHub repository, branch protection, .gitignore | 1 | Dev Lead |
| ESLint + Prettier config (all packages) | 1 | Dev Lead |
| Tailwind CSS custom config — neumorphism tokens, design system | 1 | Dev Lead |
| Vite + React 18 setup (client + admin) | 1 | Frontend Dev |
| Node.js + Express base server, health endpoint | 1 | Dev Lead |
| MongoDB Atlas cluster setup + Mongoose connection | 1 | Dev Lead |
| Cloudinary + SendGrid account setup | 1 | Dev Lead |
| GitHub Actions CI/CD workflows (test + deploy) | 2 | Dev Lead |
| Vercel projects setup (client + admin) | 2 | Dev Lead |
| DigitalOcean VPS provisioning + Nginx + PM2 | 2 | Dev Lead |
| SSL certificates (Let's Encrypt) for all 3 subdomains | 2 | Dev Lead |
| UptimeRobot monitoring setup | 2 | Dev Lead |
| Base UI component library: Button, Card, Input, Skeleton | 2 | Frontend Dev |
| Framer Motion + GSAP + AOS integration & variants library | 2 | Frontend Dev |
| Design sign-off from client on Figma mockups | 2 | UI Designer |

**Deliverable:** Running skeleton on all 3 subdomains; CI/CD green; design system in code

---

### Phase 2 — Backend API (Weeks 3–5)

**Goal:** Complete REST API with auth, all models, all routes

| Task | Week | Owner |
|------|------|-------|
| All 12 Mongoose models (User, Course, Admission, Certificate, Blog, Contact, Franchise, Testimonial, Gallery, Placement, Career, Settings) | 3 | Dev Lead |
| JWT auth: login, refresh, logout with httpOnly cookie | 3 | Dev Lead |
| RBAC middleware: role guard (superadmin / admin / editor / viewer) | 3 | Dev Lead |
| Security middleware stack: Helmet, CORS, rate limit, mongo-sanitize, xss, hpp | 3 | Dev Lead |
| Course API: CRUD + slug + filter + text search | 3 | Dev Lead |
| Admission API: create + regNo gen + verify + admin CRUD | 4 | Dev Lead |
| Certificate API: issue + QR gen + verify + revoke | 4 | Dev Lead |
| Blog API: CRUD + publish/draft + view count | 4 | Dev Lead |
| Contact API: submit + admin inbox + status update | 4 | Dev Lead |
| Franchise API: apply + approve + centre list + verify | 4 | Dev Lead |
| Gallery API: Cloudinary upload + delete | 4 | Dev Lead |
| Placement, Career, Testimonial, Settings APIs | 5 | Dev Lead |
| Email service: Nodemailer templates (admission confirm, enquiry notify) | 5 | Dev Lead |
| Winston logging + Morgan HTTP access log | 5 | Dev Lead |
| API integration tests: Supertest for all routes | 5 | QA / Dev |
| Postman collection export for all endpoints | 5 | Dev Lead |

**Deliverable:** All API endpoints working; Postman collection shared; integration tests green

---

### Phase 3 — Frontend Public Site (Weeks 6–9)

**Goal:** All 26 public pages, mobile-first, animated, SEO-ready

| Task | Week | Owner |
|------|------|-------|
| AppRoutes.jsx with lazy-loading + AnimatePresence page transitions | 6 | Frontend Dev |
| Global layout: sticky Header (transparent→solid on scroll), Footer | 6 | Frontend Dev |
| Mega Menu (multi-column courses dropdown) + AnimatePresence show/hide | 6 | Frontend Dev |
| Mobile slide-in drawer nav (Framer Motion) | 6 | Frontend Dev |
| WhatsApp CTA floating button | 6 | Frontend Dev |
| **Home page**: Spline 3D hero + parallax + AOS reveals + stats counter + featured courses (staggered) + testimonial swiper + blog previews | 7 | Frontend Dev |
| Intersection Observer hook + lazy image loading | 7 | Frontend Dev |
| GSAP ScrollTrigger — About page storytelling sticky section | 7 | Frontend Dev |
| About section pages (4 pages) | 7 | Frontend Dev |
| **Courses**: filterable grid (category + duration), course cards (layoutId + whileHover), course detail page with JSON-LD schema | 8 | Frontend Dev |
| **Admission**: multi-step form (RHF + Zod), file upload, progress indicator, RTK Query mutation, skeleton loader | 8 | Frontend Dev |
| **Certificate verify**: search + QR-code-compatible URL + Valid/Invalid states | 8 | Frontend Dev |
| **Placement**: placed students table + resume form | 8 | Frontend Dev |
| **Franchise**: overview + application form + Google Maps centre locator + verify | 9 | Frontend Dev |
| **Blog**: listing (AOS cards) + search + category filter + article page with TOC | 9 | Frontend Dev |
| Gallery (lightbox + category filter + lazy load) | 9 | Frontend Dev |
| Contact (form + map embed + toast), Results, Facilities, Career, 404 pages | 9 | Frontend Dev |
| SEO: react-helmet-async per page + JSON-LD schemas + sitemap.xml | 9 | Frontend Dev |
| Skeleton loaders for all data-fetched sections | 9 | Frontend Dev |
| Accessibility audit (axe-core + keyboard nav) | 9 | QA |

**Deliverable:** All 26 pages live on staging; mobile-tested; Lighthouse score ≥ 80

---

### Phase 4 — Admin Panel (Weeks 10–12)

**Goal:** Full-featured admin with RBAC, all CRUD, dashboard analytics

| Task | Week | Owner |
|------|------|-------|
| Admin layout: collapsible sidebar (Framer Motion variants) + topbar + ProtectedRoute | 10 | Frontend Dev |
| Admin login page with JWT auth + remember session | 10 | Frontend Dev |
| Dashboard: stats cards + Recharts (line chart + pie chart) + activity feed | 10 | Frontend Dev |
| RTK Query admin API service (all endpoints with auth headers) | 10 | Frontend Dev |
| Course management: table + add/edit form (React Quill for modules) + toggle + reorder | 11 | Frontend Dev |
| Admission management: table + search + filter + status update + CSV export | 11 | Frontend Dev |
| Certificate management: issue form + QR display + PDF print + revoke | 11 | Frontend Dev |
| Blog editor: React Quill WYSIWYG + featured image upload + SEO meta + publish/draft | 11 | Frontend Dev |
| Enquiry inbox: list + status update + email reply trigger | 11 | Frontend Dev |
| Gallery manager: React Dropzone drag-drop + category + alt text + delete | 12 | Frontend Dev |
| Testimonial management: approve + drag reorder (Framer Motion drag) + activate | 12 | Frontend Dev |
| Placement + Franchise + Career + Settings management pages | 12 | Frontend Dev |
| User management: create / deactivate admin accounts (superadmin only) | 12 | Frontend Dev |
| Admin UI animations: staggered table rows + modal animations + skeleton loaders | 12 | Frontend Dev |

**Deliverable:** Admin panel fully functional on admin.dccinfotech.com; UAT ready

---

### Phase 5 — Integrations & Enhancements (Weeks 13–14)

| Task | Week | Owner |
|------|------|-------|
| WhatsApp floating button deep-link with pre-filled message | 13 | Frontend Dev |
| Email templates (Nodemailer HTML): admission confirm, cert issued, enquiry auto-reply | 13 | Dev Lead |
| QR code generation (qrcode package) on certificate issuance | 13 | Dev Lead |
| PDF certificate generation (pdfkit) — print-ready A4 format | 13 | Dev Lead |
| Google Analytics 4 — event tracking (admission, cert verify, enquiry, WhatsApp CTA) | 13 | Frontend Dev |
| Newsletter subscription form (Mailchimp or self-managed) | 14 | Dev Lead |
| Announcement bar (admin-controlled via settings) | 14 | Frontend Dev |
| Back-to-top button (scroll-triggered, Framer Motion) | 14 | Frontend Dev |
| robots.txt + sitemap.xml auto-generation | 14 | Frontend Dev |
| Reduced motion support (@media prefers-reduced-motion) | 14 | Frontend Dev |

**Deliverable:** All integrations working on staging; emails delivering; analytics tracking

---

### Phase 6 — Testing & QA (Weeks 15–16)

| Task | Week | Owner |
|------|------|-------|
| Unit tests: API utilities + React components (Vitest + RTL) | 15 | QA / Dev |
| API integration tests: all 35 endpoints (Supertest) | 15 | QA / Dev |
| E2E tests: 5 critical Playwright scenarios | 15 | QA |
| Accessibility audit: axe-core on all pages | 15 | QA |
| Cross-browser testing: Chrome, Firefox, Safari, Edge | 15 | QA |
| Mobile testing: 375px, 768px on real Android + iOS | 15 | QA |
| Performance audit: Lighthouse CI on Home, Courses, Contact | 16 | QA |
| Security audit checklist (docs/04-security/Security-Audit.md) | 16 | Dev Lead |
| npm audit — zero HIGH/CRITICAL vulnerabilities | 16 | Dev Lead |
| UAT session with admin staff (docs/06-testing/UAT.md) | 16 | QA + Client |
| Bug fixing from QA / UAT findings | 16 | Dev Lead + Frontend |

**Deliverable:** All tests passing; Lighthouse ≥ 80 mobile; UAT sign-off received

---

### Phase 7 — Deployment & Go-Live (Weeks 17–18)

| Task | Week | Owner |
|------|------|-------|
| Production environment variables set on all services | 17 | Dev Lead |
| MongoDB Atlas production cluster: IP allowlist, alerts, backup confirm | 17 | Dev Lead |
| Final production deploy: Vercel (client + admin) + PM2 (server) | 17 | Dev Lead |
| DNS cutover from old WordPress to new site | 17 | Dev Lead |
| SSL certificates verified on all 3 subdomains | 17 | Dev Lead |
| Smoke test on production (all critical paths) | 17 | QA |
| Admin staff training session (recorded) | 18 | Dev Lead |
| Knowledge transfer: .env file, deployment guide, admin guide | 18 | Dev Lead |
| WordPress site archived (not deleted — kept as fallback for 30 days) | 18 | Dev Lead |
| Go-live announcement | 18 | Client |

**Deliverable:** Live site on production; team trained; documentation handed over

---

## 3. Milestones

| Milestone | Target Date | Description |
|-----------|------------|-------------|
| M1 — Foundation Complete | Week 2 | All environments running; CI/CD green |
| M2 — API Complete | Week 5 | All endpoints tested; Postman collection ready |
| M3 — Public Site on Staging | Week 9 | All 26 pages; mobile-tested |
| M4 — Admin Panel on Staging | Week 12 | Full CRUD; RBAC working |
| M5 — UAT Sign-off | Week 16 | Client approves; zero HIGH bugs |
| **M6 — GO LIVE** | **Week 18** | **Production deployment complete** |

---

## 4. Post-Launch Roadmap (Future Phases)

| Feature | Phase | Estimated Effort |
|---------|-------|----------------|
| Online payment (Razorpay) | Phase 8 | 2 weeks |
| Student login portal | Phase 8 | 3 weeks |
| Appointment/counselling booking | Phase 9 | 2 weeks |
| AI chatbot (GPT-4o) | Phase 9 | 3 weeks |
| CRM integration (Zoho) | Phase 10 | 3 weeks |
| Franchise MIS portal | Phase 10 | 4 weeks |
| Mobile app (React Native) | Phase 11 | 3 months |
