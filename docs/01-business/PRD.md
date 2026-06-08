# Product Requirements Document (PRD)
**Project:** DCC Infotech — MERN Stack Website Rebuild  
**Version:** 1.0  
**Date:** June 2026  

---

## 1. Product Vision

> A fast, beautiful, and fully self-managed MERN-powered education website that enables DCC Infotech to run admissions, certifications, placements, and franchise operations entirely online — reducing manual workload while increasing student reach across Bihar.

---

## 2. Product Goals

| Goal | Metric |
|------|--------|
| Self-service admissions | Student can apply online in < 5 minutes |
| Instant cert verification | Result returned in < 2 seconds |
| Zero-code content updates | Admin updates courses/blogs without developer |
| Mobile-first experience | 100% of pages fully usable on 375px screens |
| SEO visibility | Structured data on all course and blog pages |

---

## 3. User Personas

### P1 — Prospective Student (Riya, 18)
- Lives in Jehanabad; searches Google for computer courses
- Uses an Android phone (Chrome); limited internet bandwidth
- Needs: course info fast, fees upfront, easy enquiry/admission
- Pain: current site is slow, not mobile-friendly, forms confusing

### P2 — Enrolled Student (Aakash, 20)
- Already admitted; wants to check results and download certificate
- Visits site 2–3 times per semester; expects instant self-service
- Pain: no login; has to call office for result/certificate

### P3 — Franchise Seeker (Sunil, 35)
- Runs a small computer shop; wants to open a franchise centre
- Needs: ROI info, application form, contact details
- Pain: franchise page is buried; no clear CTA or process steps

### P4 — Admin Staff (Preeti, 28)
- Handles day-to-day admissions, certificates, enquiries
- Not technical; needs a clean dashboard without coding
- Pain: everything is manual (Excel sheets, email); no single system

### P5 — Director (Management)
- Wants to see KPIs: admissions trend, enquiry volume, franchise growth
- Reviews blog / testimonials before they go live
- Needs: dashboard overview, approval workflows

---

## 4. Feature List with User Stories

### 4.1 Public Website Features

#### F-01: Home Page
**User Story:** As a prospective student, I want to immediately understand what DCC Infotech offers so I can decide whether to enquire.
**Acceptance Criteria:**
- [ ] Hero section with animated slider/Spline 3D element and primary CTA buttons
- [ ] Animated stats counter (Centres / Students / Certified / Placed)
- [ ] Featured courses grid (max 6, filtered by isActive and isFeatured)
- [ ] Student testimonials carousel (auto-scroll, swipeable on mobile)
- [ ] Latest 3 blog posts section
- [ ] Quick-action buttons: Verify Certificate, New Admission, Centre Login, Results
- [ ] Floating WhatsApp CTA button (bottom-right, always visible)
- [ ] Announcement banner (dismissible, managed from admin settings)

#### F-02: Course Pages
**User Story:** As a prospective student, I want to browse and filter all courses with fees and duration so I can choose the right one.
**Acceptance Criteria:**
- [ ] Course listing page with category filter tabs (Computer / University) and duration filter
- [ ] Each course shown as a card with: name, code, duration, fee, short description
- [ ] Course detail page with: full modules list, fee breakdown (lumpsum / instalment), eligibility, enrol CTA
- [ ] Breadcrumb navigation on detail pages
- [ ] SEO meta: title, description, JSON-LD Course schema per course page
- [ ] Related courses section at bottom of detail page

#### F-03: Online Admission Form
**User Story:** As a prospective student, I want to fill an admission form online so I don't have to visit the office.
**Acceptance Criteria:**
- [ ] Multi-step form: Step 1 — Personal Info, Step 2 — Course Selection, Step 3 — Documents, Step 4 — Review & Submit
- [ ] Step progress indicator visible at all times
- [ ] Real-time validation with Zod on each step before proceeding
- [ ] Document upload: passport photo (JPG/PNG < 2MB) and ID proof (JPG/PDF < 5MB)
- [ ] Auto-generated registration number returned on success
- [ ] Confirmation email sent to student with reg number and next steps
- [ ] Admin notification email on every new admission
- [ ] Skeleton loader while form is submitting

#### F-04: Certificate Verification
**User Story:** As an employer or student, I want to verify a DCC Infotech certificate by its number so I can confirm authenticity.
**Acceptance Criteria:**
- [ ] Public search by certificate number (text input) — returns student name, course, issue date, status
- [ ] QR code scan redirects to verification URL with pre-filled cert number
- [ ] Clear "Valid" / "Invalid" / "Not Found" status display with colour coding
- [ ] Certificate detail card shown on valid result
- [ ] No login required

#### F-05: Blog
**Acceptance Criteria:**
- [ ] Blog listing: paginated (9 per page), category filter sidebar, search bar
- [ ] Blog card: thumbnail, title, excerpt, author, date, category tag
- [ ] Blog detail: full content, TOC (for long posts), related posts, social share buttons
- [ ] SEO: JSON-LD BlogPosting schema, OG tags, Twitter card per post

#### F-06: Franchise Pages
**Acceptance Criteria:**
- [ ] Franchise overview page: benefits, ROI table, 4-step process, FAQ accordion
- [ ] Application form: owner details, org name, district, state, phone, message
- [ ] Centre locator: interactive Google Map + list with search by district
- [ ] Centre verification: input centre code → returns centre name, district, status, validity
- [ ] External link to franchise login portal (app.dccinfotech.com)

#### F-07: Placement Portal
**Acceptance Criteria:**
- [ ] Placed students table: searchable by name/company, filterable by batch year
- [ ] Student card: name, course, company, designation, batch
- [ ] Resume submission form: name, email, phone, course, resume PDF upload
- [ ] Success toast on submission with "We'll get in touch" message

#### F-08: Contact Page
**Acceptance Criteria:**
- [ ] Enquiry form: name, email, phone (required), subject, message
- [ ] Google Maps embed with institute pin
- [ ] Contact info card: address, phone, email, working hours
- [ ] Auto-acknowledgement email sent to submitter
- [ ] Admin notified of new enquiry

#### F-09: Gallery
**Acceptance Criteria:**
- [ ] Image grid with category filter (Events / Lab / Classroom / Ceremonies)
- [ ] Lightbox on click with keyboard navigation
- [ ] Lazy-loaded images via Intersection Observer
- [ ] Images served via Cloudinary CDN with WebP auto-format

---

### 4.2 Admin Panel Features

#### F-10: Dashboard
- Stats cards: Total Admissions, New Enquiries (unread), Active Courses, Pending Franchise Applications
- Line chart: Monthly admissions (last 6 months) — Recharts
- Pie chart: Top 5 courses by enrolment
- Recent Activity Feed: last 10 actions with timestamp
- Quick links: Add Course, View Enquiries, Issue Certificate

#### F-11: Course Management
- Data table with search, sort, pagination
- Toggle active/inactive per course
- Drag-and-drop reorder for featured courses
- Rich form: title, code, category, duration, fees, modules (repeatable fields), SEO meta

#### F-12: Admission Management
- Table: reg number, student name, course, status, date — searchable and filterable
- Status update: Pending → Enrolled / Rejected
- View individual admission detail with uploaded documents
- Export to CSV

#### F-13: Certificate Management
- Issue certificate: select admission record → auto-fill student info → assign cert number → generate QR
- Print-ready PDF certificate generation
- Bulk issue certificates by batch
- Revoke certificate with reason

#### F-14: Enquiry Management (Inbox)
- Unread count badge on sidebar
- List view: sender, subject, date, status
- Mark as Read / Replied
- Reply trigger: opens email client pre-filled with reply template

#### F-15: Blog Editor
- WYSIWYG (React Quill): headings, bold, lists, images, code blocks, links
- Featured image upload via Cloudinary
- Tags input with autocomplete
- SEO meta: custom title, description, OG image
- Publish / Draft / Schedule toggle

#### F-16: Media Gallery Manager
- Drag-and-drop upload (React Dropzone)
- Cloudinary folder organisation
- Alt text editing per image
- Category tagging
- Delete with confirmation

#### F-17: Settings
- Site title, tagline
- SEO defaults: global meta title template, description, OG image
- Social media links
- Contact info (used across site)
- Announcement bar text + toggle on/off

---

## 5. UI/UX Requirements

### 5.1 Animation & Motion
| Requirement | Implementation |
|------------|---------------|
| Page transitions | `AnimatePresence` + `motion.div` with `initial/animate/exit` props |
| Shared element transitions | `layoutId` on course cards expanding to detail page |
| Gesture interactions | `whileHover` scale, `whileTap` press, `whileDrag` on gallery |
| Staggered list renders | `staggerChildren` in `variants` for course grid, blog list |
| Scroll-triggered reveals | Intersection Observer API for section fade-ins |
| Hero parallax | CSS `transform: translateY()` driven by scroll position |
| Hero 3D element | Spline (spline.design) embedded React component |
| Timeline scroll | GSAP ScrollTrigger for About page storytelling section |
| AOS fallback | AOS library for non-critical animated elements |

### 5.2 Layout Components
| Component | Behaviour |
|-----------|-----------|
| Header | Floating/sticky — transparent on hero, solid on scroll; backdrop blur |
| Sidebar (Admin) | Collapsible — icon-only collapsed state; full labels expanded |
| Mega Menu | Courses dropdown — multi-column grid with icons |
| Mobile Menu | Slide-in drawer from left; `AnimatePresence` enter/exit |

### 5.3 UI Components
| Component | Notes |
|-----------|-------|
| Dialog / Modal | `motion.div` backdrop fade + content scale-up; focus trap |
| Popover / Tooltip | Radix UI Popover + Tooltip primitives |
| Toast Notifications | React Toastify; positioned bottom-right; auto-dismiss 4s |
| Skeleton Loaders | Pulse animation via CSS; matches content layout exactly |
| Sticky Sections | GSAP `pin: true` on About page timeline and process steps |

### 5.4 Visual Style — Neumorphism
```css
/* Neumorphic card token */
--neu-bg:          #e8edf2;
--neu-shadow-light: #ffffff;
--neu-shadow-dark:  #c5ccd5;
--neu-radius:       16px;

.neu-card {
  background: var(--neu-bg);
  border-radius: var(--neu-radius);
  box-shadow:
    8px 8px 16px var(--neu-shadow-dark),
    -8px -8px 16px var(--neu-shadow-light);
}
.neu-card:hover {
  box-shadow:
    4px 4px 8px var(--neu-shadow-dark),
    -4px -4px 8px var(--neu-shadow-light);
}
```

---

## 6. Technical Requirements Summary

| Requirement | Decision |
|-------------|---------|
| Frontend | React 18 + Vite + Tailwind CSS |
| Animations | Framer Motion + GSAP + AOS |
| 3D Hero | Spline React component |
| State | Redux Toolkit + RTK Query |
| Forms | React Hook Form + Zod |
| Backend | Node.js 20 + Express 4 |
| Database | MongoDB Atlas + Mongoose 8 |
| Auth | JWT (access 15min + refresh 7d httpOnly cookie) |
| File Storage | Cloudinary |
| Email | SendGrid / Nodemailer |
| Hosting | Vercel (frontend + admin) + DigitalOcean (API) |

---

## 7. Release Criteria (MVP)

A release is ready for production when:
- [ ] All P1 and P2 features pass QA
- [ ] Google PageSpeed mobile score ≥ 80 on Home, Courses, and Contact pages
- [ ] Zero HIGH or CRITICAL security findings
- [ ] Admin staff has completed UAT and signed off
- [ ] SSL active on all three subdomains
- [ ] Uptime monitoring configured and sending alerts
