# User Acceptance Testing (UAT)
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  
**Testers:** Admin Staff, Director, Sample Students  

---

## 1. UAT Scope

UAT validates that the system meets business requirements from the end-user perspective. It is conducted on the staging environment with real data entered by actual admin staff.

---

## 2. UAT Test Cases

### Module 1: Public Website

| ID | Test | Steps | Expected | Pass/Fail | Tester | Notes |
|----|------|-------|---------|-----------|--------|-------|
| UAT-01 | Browse computer courses | Go to /courses → filter Computer | Courses displayed as cards with fees | | | |
| UAT-02 | View DCA course detail | Click DCA card | Full modules, fees, and enrol button visible | | | |
| UAT-03 | Submit enquiry | Fill contact form → Submit | Success message + email received | | | |
| UAT-04 | Verify valid certificate | Enter known cert number | "Valid" card shown with student name | | | |
| UAT-05 | Verify invalid certificate | Enter random number | "Not found" message shown | | | |
| UAT-06 | Submit admission (mobile) | On Android phone at 375px | Form works, progresses through steps | | | |
| UAT-07 | WhatsApp CTA | Click floating WhatsApp button | Opens WhatsApp with pre-filled message | | | |
| UAT-08 | Franchise application | Fill /franchise/apply → Submit | Success message shown | | | |
| UAT-09 | Blog reads correctly | Open any blog post | Article readable, no broken images | | | |
| UAT-10 | Page load speed | Open homepage on mobile network | Page usable within 5 seconds | | | |

### Module 2: Admin Panel

| ID | Test | Steps | Expected | Pass/Fail | Tester | Notes |
|----|------|-------|---------|-----------|--------|-------|
| UAT-11 | Admin login | Enter correct credentials | Dashboard visible | | | |
| UAT-12 | Add new course | Admin → Courses → Add New | Course appears on public site | | | |
| UAT-13 | Edit course fees | Edit DCA → change fee → Save | Updated fee visible on public site | | | |
| UAT-14 | View admission | Admissions → Search reg number | Student details visible | | | |
| UAT-15 | Approve admission | Change status to Enrolled | Status updated in table | | | |
| UAT-16 | Issue certificate | Certificates → Issue → Select admission | Cert number generated; QR visible | | | |
| UAT-17 | Write blog post | Blog → New → Fill and Publish | Post appears on public /blog | | | |
| UAT-18 | View enquiry inbox | Contacts → see new enquiries | Enquiries listed with status | | | |
| UAT-19 | Upload gallery image | Gallery → Upload | Image appears in public gallery | | | |
| UAT-20 | Toggle course off | Deactivate DCA | Course no longer appears on /courses | | | |
| UAT-21 | Approve franchise | Franchise → select application → Approve | Centre appears on /franchise/locate map | | | |
| UAT-22 | Update site settings | Settings → change announcement bar | Banner appears on homepage | | | |

---

## 3. UAT Sign-off Criteria

UAT is considered passed when:
- [ ] All CRITICAL UAT test cases pass without defects
- [ ] No HIGH-severity defects remain open
- [ ] Admin staff confirms they can manage content independently
- [ ] Director has reviewed and approved the dashboard view
- [ ] At least one student successfully completes the admission journey on mobile

---

## 4. UAT Sign-off

| Stakeholder | Role | Date | Signed |
|------------|------|------|--------|
| | Director, DCC Infotech | | |
| | Admin Staff (Registrar) | | |
| | Lead Developer | | |

---

## 5. UAT Defect Log

| ID | Test Case | Defect Description | Severity | Status | Fixed in |
|----|-----------|-------------------|---------|--------|---------|
| DEF-001 | | | | | |
