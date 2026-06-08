# User Acceptance Testing (UAT) Checklist — DCC Infotech MERN Project

**Phase:** 6 — Testing & QA
**Purpose:** Client-facing sign-off checklist to confirm the system meets business requirements before go-live (Phase 7).
**Tester:** ______________________  **Date:** ______________________
**Environment tested:** ☐ Staging  ☐ Local  ☐ Production-preview

> Instructions: For each test case, perform the action described, observe the result, and mark Pass or Fail. Add notes for any failure or unexpected behaviour. All "Critical" cases must Pass before go-live.

---

## A. Public Website

| # | Area | Test Case | Steps | Expected Result | Priority | Pass | Fail | Notes |
|---|------|-----------|-------|-----------------|----------|------|------|-------|
| 1 | Home Page | Page loads with hero, stats, courses, testimonials | Open www.dccinfotech.com | All sections render, no broken images, animations run smoothly | Critical | ☐ | ☐ | |
| 2 | Navigation | Header & mega menu work | Hover/click "Courses" in nav (desktop) | Mega menu opens showing course categories and quick links | High | ☐ | ☐ | |
| 3 | Navigation | Mobile drawer works | On a phone (or <1024px), tap hamburger icon | Drawer slides in from left with all nav links; closes on backdrop tap, X, or link click | Critical | ☐ | ☐ | |
| 4 | Courses | Course listing & filter | Go to Courses page, filter by category | Course cards update to match selected category, no page reload | High | ☐ | ☐ | |
| 5 | Courses | Course detail page | Click any course card | Detail page opens with fees, duration, syllabus, and an "Apply Now" button | Critical | ☐ | ☐ | |
| 6 | Admission | Submit admission form | Go to Admission page, complete all 4 steps with valid test data, submit | Confirmation screen shows a registration number in format `DCC-YYYY-XXXX` | Critical | ☐ | ☐ | |
| 7 | Admission | Form validation | Try submitting Step 1 with empty/invalid fields (e.g., bad phone number) | Inline error messages appear; form does not proceed | High | ☐ | ☐ | |
| 8 | Certificate | Verify a certificate | Go to Verify Certificate page, enter a known registration number | Student name, course, and status are displayed | Critical | ☐ | ☐ | |
| 9 | Certificate | Invalid certificate lookup | Enter a registration number that does not exist | Clear "not found" message is shown (no crash) | High | ☐ | ☐ | |
| 10 | Contact | Submit contact form | Fill out and submit the Contact page form with valid details | Success toast appears, form resets, and a notification is logged | High | ☐ | ☐ | |
| 11 | WhatsApp | Floating WhatsApp button | Visit any public page | Button is visible bottom-right, opens WhatsApp chat with the institute number | Medium | ☐ | ☐ | |
| 12 | Blog | Browse and read articles | Open Blog page, click into an article | Article loads with images, formatted content, and related posts | Medium | ☐ | ☐ | |
| 13 | Other Pages | About, Placements, Gallery, Franchise, Careers load correctly | Visit each page from the footer/nav | Content displays correctly with no layout breakage | Medium | ☐ | ☐ | |
| 14 | Responsiveness | Mobile layout (375px) | View Home, Courses, Admission on a small phone screen | No horizontal scrolling, text readable, buttons tappable | Critical | ☐ | ☐ | |
| 15 | Responsiveness | Tablet & desktop layout (768px, 1280px) | View key pages at tablet and desktop widths | Layout adapts correctly (grids reflow, nav switches appropriately) | High | ☐ | ☐ | |
| 16 | Performance | Page load speed | Load the Home page on mobile network throttling (e.g., "Fast 3G") | Page becomes usable within ~3 seconds; no long blank screen | High | ☐ | ☐ | |
| 17 | SEO | Search engine basics | View page source / use browser dev tools on 2–3 pages | Each page has a unique title, meta description, and Open Graph tags | Medium | ☐ | ☐ | |

---

## B. Admin Panel

| # | Area | Test Case | Steps | Expected Result | Priority | Pass | Fail | Notes |
|---|------|-----------|-------|-----------------|----------|------|------|-------|
| 18 | Login | Admin authentication | Go to admin.dccinfotech.com, log in with valid credentials | Redirects to Dashboard; invalid credentials show a clear error toast | Critical | ☐ | ☐ | |
| 19 | Dashboard | Overview stats display | View Dashboard after login | Real counts for courses, admissions, students, etc. are shown (not placeholders) | High | ☐ | ☐ | |
| 20 | Courses | Add / edit a course | Create a new course, then edit it (price, duration, description) | Course appears in the list immediately and reflects on the public site after refresh | Critical | ☐ | ☐ | |
| 21 | Admissions | Review and update admission status | Open an admission entry, change its status (e.g., Pending → Enrolled) | Status updates immediately and is reflected when the student checks their certificate/status | Critical | ☐ | ☐ | |
| 22 | Content | Manage blog, gallery, testimonials, careers, settings | Create/update one entry in each of these sections | Changes save successfully with confirmation, and (where applicable) appear on the public site | High | ☐ | ☐ | |

---

## Sign-off Summary

**Total test cases:** 22
**Passed:** ______  **Failed:** ______  **Not tested:** ______

**Critical issues found (must be resolved before go-live):**

1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

**Overall verdict:**
☐ Approved for go-live
☐ Approved with minor issues noted (non-critical fixes can follow post-launch)
☐ Not approved — critical issues must be fixed and re-tested

---

### Client Sign-off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Client representative | | | |
| Project lead (DCC Infotech / dev team) | | | |

By signing above, the client representative confirms that the system has been reviewed against this checklist and is approved for the verdict indicated.
