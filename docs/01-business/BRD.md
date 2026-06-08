# Business Requirements Document (BRD)
**Project:** DCC Infotech — MERN Stack Website Rebuild  
**Version:** 1.0  
**Date:** June 2026  
**Status:** Approved  

---

## 1. Executive Summary

DCC Infotech is a premier computer training institute established in 2004 in Jehanabad, Bihar, India. The existing website is built on WordPress 6.4.8 and no longer meets the institute's operational, design, or scalability needs. This document defines the business requirements for rebuilding the website using the MERN stack (MongoDB, Express.js, React.js, Node.js) with a modern UI/UX, comprehensive admin panel, and scalable architecture.

---

## 2. Business Context

### 2.1 Organization Background
| Field | Details |
|-------|---------|
| Institute Name | DCC Infotech |
| Established | 5 October 2004 |
| Location | Jehanabad, Bihar, India (PIN: 804408) |
| Governing Body | ASIM DRISTI (Regd. No. 829/07, Society Act 21, 1860) |
| Certification | ISO 9001:2008 via STS Pvt. Ltd. |
| Contact | +91 9934903689 |

### 2.2 Current State
- Website runs WordPress 6.4.8 — outdated, plugin-heavy, insecure
- No mobile-first design; poor responsiveness
- Manual certificate and admission processes
- No lead management or CRM
- Franchise portal on separate, visually inconsistent subdomain
- No student portal; results/certificates checked via basic lookup only

### 2.3 Desired State
- Modern, fast, SEO-optimised MERN stack website
- Automated online admission, certificate issuance, and verification
- Integrated admin panel for all content and operational management
- Franchise management module with centre portal
- Placement management with student resume tracking
- Lead capture with enquiry management dashboard

---

## 3. Business Objectives

| ID | Objective | KPI | Target |
|----|-----------|-----|--------|
| BO-01 | Increase online admissions | Online admission form submissions/month | 50+ by Month 3 |
| BO-02 | Improve local SEO ranking | Google rank for "computer institute Jehanabad" | Top 3 within 6 months |
| BO-03 | Reduce admin workload | Hours spent on manual certificate processing/week | Reduce by 60% |
| BO-04 | Grow franchise network | New franchise applications via website/month | 5+ per month |
| BO-05 | Improve mobile experience | Mobile bounce rate | Below 50% |
| BO-06 | Increase page performance | Google PageSpeed score (mobile) | 80+ |
| BO-07 | Student self-service | Certificate verifications without staff involvement | 90%+ |

---

## 4. Stakeholders

| Role | Name / Title | Interest | Influence |
|------|-------------|---------|-----------|
| Primary Sponsor | Director, DCC Infotech | Website meets business goals | HIGH |
| Admin Staff | Office Manager / Registrar | Reduced manual work, easy admin panel | HIGH |
| Students | Enrolled / Prospective | Easy admissions, cert verification | MEDIUM |
| Franchise Owners | Centre owners across Bihar | Franchise portal, centre info | MEDIUM |
| Employers | Placement partners | Submit job requests, see student profiles | LOW |
| Development Team | MERN Developers | Clear technical requirements | HIGH |

---

## 5. Business Requirements

### 5.1 Core Business Requirements

#### BR-01: Online Admission System
- The system SHALL allow prospective students to submit admission forms online
- The system SHALL auto-generate a unique registration number upon successful submission
- The system SHALL send email confirmation to the student and notify the admin
- The system SHALL allow admission status verification by registration number (public)

#### BR-02: Certificate Management
- The system SHALL allow admins to issue digital certificates to certified students
- Each certificate SHALL have a unique certificate number and a QR code linking to a public verification URL
- The system SHALL allow anyone to verify a certificate by entering its number or scanning the QR code
- The system SHALL support typing test certificates as a separate type

#### BR-03: Course Information
- The system SHALL display all 25+ computer and university courses with full details
- Each course SHALL show: course code, duration, fee structure (lumpsum and instalment), modules, and eligibility
- The system SHALL support filtering courses by category (computer / university) and duration
- Admins SHALL be able to add, edit, deactivate, and reorder courses without developer involvement

#### BR-04: Franchise Management
- The system SHALL provide a public-facing franchise application form
- The system SHALL allow verification of registered franchise centres by centre code
- The system SHALL display an interactive map with all active franchise centre locations
- Admins SHALL be able to approve/reject franchise applications and assign centre codes

#### BR-05: Placement Portal
- The system SHALL display a searchable directory of placed students with company and designation
- The system SHALL allow job seekers to submit their resume via a web form
- The system SHALL allow admins to manage the placed student directory

#### BR-06: Blog & News
- The system SHALL support a content-managed blog with categories, tags, and featured images
- Blog posts SHALL be searchable and SEO-optimised with custom meta per post
- Admins SHALL be able to publish, draft, and schedule blog posts

#### BR-07: Contact & Lead Management
- The system SHALL provide a contact enquiry form on a dedicated contact page and sidebar widget
- All enquiries SHALL be stored in the database and visible in an admin inbox
- Admins SHALL be able to update enquiry status (New / Read / Replied)
- The system SHALL send an auto-acknowledgement email to every enquiry submitter

#### BR-08: Admin Panel
- All website content SHALL be manageable from a secure, role-based admin panel
- The admin panel SHALL NOT be accessible from the public domain
- The admin panel SHALL support roles: superadmin, admin, editor, viewer

### 5.2 Non-Functional Business Requirements

#### BR-09: Performance
- Public pages SHALL achieve Google PageSpeed score ≥ 80 on mobile
- API responses SHALL complete within 500ms under normal load

#### BR-10: Availability
- The website SHALL target 99.5% uptime (measured monthly)
- Planned maintenance SHALL be communicated 24 hours in advance

#### BR-11: Security & Data Privacy
- All student personal data SHALL be stored securely and never exposed via public APIs
- Admin panel SHALL enforce strong password policy and JWT-based authentication
- File uploads SHALL be restricted to images and PDFs only

#### BR-12: Scalability
- The system SHALL support 10,000+ concurrent students across the franchise network
- The architecture SHALL support horizontal scaling without major refactoring

---

## 6. Assumptions

1. The institute will provide all content (course details, photos, existing data) in digital format
2. An active domain (dccinfotech.com) is available with DNS control
3. A business email account is available for transactional email (SendGrid / SMTP)
4. MongoDB Atlas and Cloudinary free/starter tiers are acceptable for initial launch
5. The development team has full control over server configuration

---

## 7. Constraints

| Constraint | Description |
|------------|-------------|
| Technology | Must use MERN stack exclusively |
| Budget | Cost-optimised using free/starter tiers where possible |
| Timeline | MVP delivery within 18 weeks |
| Language | Primary content language: English (Hindi content secondary) |
| Browser Support | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| Mobile | Must support Android 8+ and iOS 13+ browsers |

---

## 8. Success Criteria

The project will be considered successful when:
- [ ] All 26 public pages are live, responsive, and SEO-optimised
- [ ] Online admission form receives submissions without developer intervention
- [ ] Certificate verification returns valid results by cert number or QR code
- [ ] Admin panel is fully functional for all CRUD operations
- [ ] Google PageSpeed score ≥ 80 on mobile for the home page
- [ ] Zero critical security vulnerabilities in OWASP Top 10 audit
- [ ] Knowledge transfer completed: admin staff can manage content independently

---

## 9. Out of Scope

- Mobile app (iOS/Android) — future phase
- Online payment gateway — Phase 4
- Student LMS / course delivery platform — future phase
- Live streaming or video hosting — not required
- Integration with existing franchise app (app.dccinfotech.com) — Phase 4 migration
