# Project Scope Document
**Project:** DCC Infotech — MERN Stack Website Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Project Summary

Rebuild the DCC Infotech website from WordPress to a full MERN stack application consisting of three independent deployable units:
1. **client/** — Public-facing React SPA (www.dccinfotech.com)
2. **admin/** — Staff admin panel React SPA (admin.dccinfotech.com)
3. **server/** — Node.js/Express REST API (api.dccinfotech.com)

---

## 2. In Scope

### 2.1 Frontend (client/)
- [ ] Home page with animated hero (Spline 3D + Framer Motion), stats, courses, testimonials, news
- [ ] About section: About Us, Mission & Vision, Director Profile, Director's Message
- [ ] Courses: listing with filter, 25+ individual course detail pages (dynamic via slug)
- [ ] Admission: multi-step online form with document upload + verification lookup
- [ ] Certificate: public verification by cert number + QR code
- [ ] Placement: placed students directory + resume submission
- [ ] Franchise: overview, application form, centre locator map, centre verification
- [ ] Blog: listing, search, category filter, full article with related posts
- [ ] Gallery: categorised photo gallery with lightbox
- [ ] Career: open positions listing + application form
- [ ] Results: student result lookup
- [ ] Facilities: lab and campus info page
- [ ] Contact: enquiry form + Google Maps + contact info
- [ ] Global: sticky/floating header, mega menu, mobile drawer, WhatsApp CTA, back-to-top
- [ ] SEO: react-helmet-async, JSON-LD schemas, sitemap.xml, robots.txt
- [ ] Full mobile responsiveness (320px–1440px+)
- [ ] Neumorphic design system with Tailwind custom config
- [ ] Framer Motion page transitions, AnimatePresence, staggered lists
- [ ] GSAP ScrollTrigger for storytelling sections
- [ ] AOS for general scroll-triggered reveals
- [ ] Spline 3D hero element
- [ ] Intersection Observer for lazy image loading
- [ ] Parallax hero scrolling effect

### 2.2 Admin Panel (admin/)
- [ ] Secure JWT login page
- [ ] Dashboard with stats, charts (Recharts), activity feed
- [ ] Course CRUD: add, edit, deactivate, reorder
- [ ] Admission management: view, status update, CSV export
- [ ] Certificate issuance: generate cert number, QR code, print-ready PDF
- [ ] Blog editor: WYSIWYG (React Quill), image upload, SEO meta, publish/draft
- [ ] Enquiry inbox: status management, email reply trigger
- [ ] Testimonial management: approve, reorder, activate
- [ ] Gallery manager: drag-drop upload, alt text, delete
- [ ] Placement management: add/remove placed students
- [ ] Franchise management: view applications, approve, assign centre codes
- [ ] Career management: post jobs, view applications
- [ ] Site settings: SEO defaults, contact info, social links, announcement bar
- [ ] User management: create/deactivate admin accounts, assign roles (superadmin only)
- [ ] Collapsible sidebar navigation
- [ ] Role-based access control (superadmin, admin, editor, viewer)

### 2.3 Backend API (server/)
- [ ] RESTful API with 35+ endpoints across 12 resource domains
- [ ] JWT authentication with access + refresh token rotation
- [ ] Role-based route protection middleware
- [ ] Mongoose models for all 12 collections
- [ ] Input validation (Joi) on all POST/PUT routes
- [ ] Cloudinary integration for all file uploads
- [ ] Nodemailer/SendGrid transactional email: admission confirm, enquiry notify, cert issue notify
- [ ] QR code generation (qrcode package) for certificates
- [ ] Rate limiting, CORS, Helmet security headers
- [ ] Winston structured logging
- [ ] MongoDB Atlas connection with connection pooling
- [ ] Standard API response envelope `{success, message, data, pagination}`
- [ ] Global error handling middleware
- [ ] Health check endpoint: `GET /api/health`

### 2.4 Infrastructure & DevOps
- [ ] GitHub repository with monorepo structure (client, admin, server, shared, docs, deployment)
- [ ] GitHub Actions CI/CD for frontend (Vercel auto-deploy) and API (SSH deploy to VPS)
- [ ] Nginx reverse proxy config for api.dccinfotech.com
- [ ] PM2 cluster mode setup for Node.js server
- [ ] Let's Encrypt SSL for all three subdomains
- [ ] MongoDB Atlas M10 cluster setup with daily backup enabled
- [ ] UptimeRobot monitoring for www, admin, and api subdomains
- [ ] ESLint + Prettier config across all packages
- [ ] .env.example templates for all environments

### 2.5 Documentation (this docs/ folder)
- [ ] BRD, PRD, Scope (01-business)
- [ ] Design System (02-design)
- [ ] TRD, Architecture, Database, API docs (03-technical)
- [ ] Security Requirements, Threat Model, Audit Checklist (04-security)
- [ ] Infrastructure, Deployment, Backup guides (05-devops)
- [ ] Test Plan, QA, UAT (06-testing)
- [ ] Logging, Monitoring, Incident Response (07-monitoring)
- [ ] Privacy Policy, Terms of Service (08-legal)
- [ ] Roadmap, Sprint Plan, Risk Register (09-project-management)

---

## 3. Out of Scope

| Item | Reason |
|------|--------|
| Mobile app (iOS/Android) | Future phase; not in current budget |
| Online payment gateway (Razorpay) | Phase 4 enhancement |
| Student LMS / course delivery | Not requested by client |
| Video hosting / live streaming | Not a current need |
| Integration with existing app.dccinfotech.com | Migration deferred to Phase 4 |
| AI chatbot | Phase 4 enhancement |
| CRM integration (Zoho/HubSpot) | Phase 4 enhancement |
| Multilingual (Hindi) content | Secondary language content deferred |
| PWA / offline support | Not in scope for MVP |
| Custom email server | Using SendGrid; no self-hosted SMTP |

---

## 4. Dependencies

| Dependency | Type | Notes |
|------------|------|-------|
| Content from client | External | Course details, photos, testimonials, existing student data |
| Domain DNS control | External | Required for subdomain setup |
| MongoDB Atlas account | Infrastructure | Client to provide or developer to create |
| Cloudinary account | Infrastructure | Free tier sufficient for MVP |
| SendGrid account | Infrastructure | 100 free emails/day |
| DigitalOcean VPS | Infrastructure | 4GB RAM / 2 vCPU Ubuntu 22.04 |
| Vercel account | Infrastructure | Free tier for frontend deployments |
| Spline 3D scene | Design | Hero 3D animation must be designed/provided |
| Figma designs | Design | UI designer to provide wireframes before Phase 3 dev starts |

---

## 5. Assumptions

1. Client will deliver all text content and images in digital format before Phase 3 begins
2. Existing student/admission data migration is NOT in scope (fresh start; historical data kept in legacy system)
3. The development team has unrestricted SSH access to the production VPS
4. A dedicated admin email address will be set up by the client before go-live
5. The Spline 3D scene for the hero will be designed by the UI designer during Phase 1

---

## 6. Deliverables

| Deliverable | Format | Owner |
|------------|--------|-------|
| Source code | GitHub private repository | Dev Lead |
| Documentation | Markdown in docs/ folder | Dev Lead |
| Deployed live website | www.dccinfotech.com | Dev Lead |
| Deployed admin panel | admin.dccinfotech.com | Dev Lead |
| Deployed API | api.dccinfotech.com | Dev Lead |
| Admin panel training | Screen recording + 1 live session | Dev Lead |
| .env files | Handed over securely (not in git) | Dev Lead |

---

## 7. Acceptance Process

1. Developer submits each phase for review via staging URL
2. Client/admin staff reviews against PRD acceptance criteria
3. Issues raised in GitHub Issues; bugs fixed within agreed SLA
4. Sign-off per phase before next phase begins
5. Final go-live sign-off from Director
