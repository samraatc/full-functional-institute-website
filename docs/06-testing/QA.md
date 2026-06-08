# QA Process & Standards
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. QA Definition of Done

A feature is QA-complete when:
- [ ] Unit tests written and passing
- [ ] API integration tests written and passing
- [ ] UI renders correctly on Chrome, Firefox, Safari, Edge
- [ ] Mobile view tested at 375px, 768px, 1024px
- [ ] No console errors or warnings in browser
- [ ] Accessibility: no critical axe-core violations
- [ ] Animations work without jank (60fps)
- [ ] `Framer Motion` AnimatePresence — enter/exit working
- [ ] GSAP ScrollTrigger — triggers at correct scroll positions
- [ ] Skeleton loaders appear during data loading
- [ ] Error states handled gracefully
- [ ] Toast notifications appear and auto-dismiss

---

## 2. Browser / Device Test Matrix

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome 120+ | ✅ Required | ✅ Required |
| Firefox 120+ | ✅ Required | ➖ Optional |
| Safari 17+ | ✅ Required | ✅ Required (iOS) |
| Edge 120+ | ✅ Required | ➖ Optional |
| Chrome on Android | — | ✅ Required |

### Device Sizes
| Size | Device | Test Points |
|------|--------|------------|
| 375px | iPhone SE / Small Android | Full nav, forms, cards |
| 390px | iPhone 15 | Same |
| 768px | iPad Portrait | Tablet layout |
| 1024px | iPad Landscape / Small Laptop | Two-column layouts |
| 1280px | Desktop Standard | Full layout |
| 1440px | Large Desktop | Wide layout check |

---

## 3. Feature QA Checklists

### 3.1 Home Page
- [ ] Hero Spline 3D loads (or fallback image shows on mobile)
- [ ] Hero parallax effect on scroll (desktop only)
- [ ] Stats counter animates on scroll into view (Intersection Observer)
- [ ] Featured courses grid: 3 col (desktop), 2 col (tablet), 1 col (mobile)
- [ ] Course cards: `whileHover` lift animation working
- [ ] Testimonial carousel: autoplay + swipe on mobile
- [ ] Blog section: latest 3 posts render
- [ ] WhatsApp CTA button: fixed, visible, opens correct chat link
- [ ] Announcement bar: dismissible, shows if enabled in settings
- [ ] Quick action buttons: all 4 navigate correctly

### 3.2 Admission Form
- [ ] Step 1: name, email, phone validations fire on blur
- [ ] Step 1: cannot proceed with invalid fields
- [ ] Step 2: course dropdown populates from API
- [ ] Step 3: photo upload accepts JPG/PNG, rejects PDF and >2MB
- [ ] Step 3: idProof accepts JPG/PNG/PDF, rejects .exe
- [ ] Step 4: review shows all entered data correctly
- [ ] Submit: skeleton loader shows during API call
- [ ] Submit: success toast + reg number displayed on success
- [ ] Submit: error toast if API call fails (network error simulation)
- [ ] Email received by test student email with reg number

### 3.3 Certificate Verification
- [ ] Valid cert number returns student card with "Valid" badge (green)
- [ ] Invalid cert number returns "Certificate not found" message (red)
- [ ] Revoked cert shows "Certificate revoked" with reason
- [ ] QR scan on mobile redirects to correct URL
- [ ] Result renders within 2 seconds

### 3.4 Admin Dashboard
- [ ] Login with wrong password shows error toast
- [ ] Login rate limit: 6th attempt shows 429 message
- [ ] Dashboard stats load via RTK Query
- [ ] Recharts line chart renders and is responsive
- [ ] Sidebar collapses to icon-only mode (motion.aside animation)
- [ ] Sidebar label fade animation works on expand/collapse

### 3.5 Animation QA
- [ ] Page transitions: `AnimatePresence` — no content flash between pages
- [ ] Course card → detail `layoutId` shared transition is smooth
- [ ] Staggered course grid: items appear sequentially (not all at once)
- [ ] Modal: backdrop fade + content spring animation on open
- [ ] Modal: content scale-out on close
- [ ] GSAP About timeline: items animate from left/right on scroll
- [ ] GSAP sticky pin: milestones section pins correctly
- [ ] AOS elements fade up on scroll (non-critical sections)
- [ ] All animations disabled if `prefers-reduced-motion` is set

---

## 4. Bug Severity & SLA

| Severity | Definition | Fix SLA |
|----------|-----------|---------|
| CRITICAL | Site down, data loss, security breach | Same day |
| HIGH | Core feature broken (form not submitting, cert verify down) | 24 hours |
| MEDIUM | Feature degraded, wrong data, layout broken on one device | 3 days |
| LOW | Minor visual glitch, typo, non-functional animation | Next sprint |

---

## 5. QA Tools

```bash
# Run all unit tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npx playwright test

# Run accessibility check
npx playwright test --grep "a11y"

# Lint check
npm run lint

# Type check (if using TypeScript)
npm run type-check

# Bundle size analysis
npm run build && npx vite-bundle-analyzer dist/stats.html
```
