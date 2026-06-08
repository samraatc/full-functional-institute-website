# ─────────────────────────────────────────────────────────────────────────────
#  DCC INFOTECH — PROJECT INSTRUCTIONS (MASTER GUIDE)
#  Read this fully before writing a single line of code.
# ─────────────────────────────────────────────────────────────────────────────

**Version:** 1.0 | **Date:** June 2026  
**Stack:** MongoDB · Express.js · React.js · Node.js (MERN)

---

## TABLE OF CONTENTS

1. [Quick Reference](#1-quick-reference)
2. [Documentation Map](#2-documentation-map)
3. [Tech Stack — Non-Negotiable Rules](#3-tech-stack--non-negotiable-rules)
4. [Project Structure Rules](#4-project-structure-rules)
5. [Git Workflow & Branching](#5-git-workflow--branching)
6. [Coding Standards & Conventions](#6-coding-standards--conventions)
7. [Responsive Design — Mobile-First Rules](#7-responsive-design--mobile-first-rules)
8. [Neumorphism Design Rules](#8-neumorphism-design-rules)
9. [Animation System Rules](#9-animation-system-rules)
10. [UI Component Rules](#10-ui-component-rules)
11. [API Design Rules](#11-api-design-rules)
12. [Database Rules](#12-database-rules)
13. [Security Rules](#13-security-rules)
14. [Testing Requirements](#14-testing-requirements)
15. [Performance Requirements](#15-performance-requirements)
16. [Task Checklist — Before Every Commit](#16-task-checklist--before-every-commit)
17. [Definition of Done](#17-definition-of-done)

---

## 1. Quick Reference

| Item | Value |
|------|-------|
| Public site | www.dccinfotech.com |
| Admin panel | admin.dccinfotech.com |
| API base | https://api.dccinfotech.com/api |
| GitHub repo | github.com/your-org/dcc-infotech-mern |
| Main branch | `main` (protected) |
| Dev branch | `develop` |
| Node version | 20 LTS |
| Package manager | npm (no yarn, no pnpm) |
| Styling | Tailwind CSS 3 + custom neumorphism tokens |
| Component lib | shadcn/ui (public) + Ant Design (admin) |
| Animation | Framer Motion 11 + GSAP 3 + AOS 3 |
| 3D hero | Spline (react-spline) |
| State | Redux Toolkit 2 + RTK Query |
| Forms | React Hook Form 7 + Zod 3 |
| DB | MongoDB Atlas (Mongoose 8) |
| Auth | JWT — access 15min / refresh 7d httpOnly cookie |
| File storage | Cloudinary |
| Email | Nodemailer + SendGrid |

---

## 2. Documentation Map

> **Rule: Before starting any task, read the relevant doc first.**

| What you are building | Read first |
|----------------------|-----------|
| Any feature at all | `docs/01-business/PRD.md` |
| Project scope decisions | `docs/01-business/Scope.md` |
| UI component or page | `docs/02-design/Design-System.md` |
| API endpoint | `docs/03-technical/API.md` |
| Mongoose model | `docs/03-technical/Database.md` |
| Architecture decision | `docs/03-technical/Architecture.md` |
| Tech stack choice | `docs/03-technical/TRD.md` |
| Security middleware | `docs/04-security/Security-Requirements.md` |
| Deployment step | `docs/05-devops/Deployment.md` |
| Test | `docs/06-testing/Test-Plan.md` |
| Monitoring / logging | `docs/07-monitoring/Logging.md` |
| Current phase tasks | `PHASE-PLAN.md` → find your phase |

---

## 3. Tech Stack — Non-Negotiable Rules

### ✅ ONLY use these technologies
```
Frontend:  React 18, Vite 5, Tailwind CSS 3, Framer Motion 11,
           GSAP 3 + ScrollTrigger, AOS 3, Spline (react-spline),
           Redux Toolkit 2, RTK Query, React Hook Form 7, Zod 3,
           React Router 6, Axios 1, shadcn/ui, Radix UI,
           Lucide React, React Toastify, Swiper, React Helmet Async,
           Recharts (admin only), React Quill (admin only),
           React Dropzone (admin only), dayjs

Backend:   Node.js 20 LTS, Express 4, Mongoose 8,
           jsonwebtoken 9, bcryptjs 2, Multer 1, Cloudinary SDK,
           Nodemailer 6, qrcode 1, pdfkit,
           express-rate-limit 7, helmet 7,
           express-mongo-sanitize 2, xss-clean, hpp, cors 2,
           morgan 1, winston 3, joi 17, dotenv 16

Testing:   Vitest, React Testing Library, Supertest, Playwright, axe-core

DevOps:    GitHub Actions, Vercel, DigitalOcean, PM2, Nginx, Certbot
```

### ❌ NEVER use these
```
- Create React App (use Vite)
- Moment.js (use dayjs)
- jQuery (no exceptions)
- class-based React components (use functional + hooks)
- Styled-components or Emotion (use Tailwind)
- Any CSS framework other than Tailwind (no Bootstrap, no MUI on public site)
- localStorage for sensitive data (tokens) — use Redux memory + httpOnly cookies
- Direct DOM manipulation (no document.getElementById)
- Synchronous fs operations in Node.js (use async/await)
- eval() anywhere
- console.log in production code (use Winston logger on server, remove from client)
```

---

## 4. Project Structure Rules

### Rule 4.1 — Monorepo structure is fixed
```
dcc-infotech-mern/
├── client/     ← Public React SPA only
├── admin/      ← Admin React SPA only
├── server/     ← Express API only
├── shared/     ← Pure utilities, Zod schemas, constants ONLY
├── docs/       ← Documentation ONLY
├── deployment/ ← Nginx, Docker, CI/CD ONLY
├── INSTRUCTIONS.md
└── PHASE-PLAN.md
```
**Never put server code in client/. Never put client code in server/.**

### Rule 4.2 — client/ folder structure is fixed
```
client/src/
├── api/          RTK Query slices only — no fetch() or axios calls outside here
├── app/          Redux store only
├── assets/       Static files only (images, fonts)
├── components/   Reusable components only — NO page-level logic
│   ├── ui/       Atomic: Button, Card, Input, Badge, Skeleton, Modal...
│   ├── layout/   Header, Footer, MobileDrawer, Breadcrumb
│   ├── course/   CourseCard, CourseGrid, CourseFilter
│   ├── home/     HeroSection, StatsCounter, TestimonialsCarousel
│   └── common/   SEO, ErrorBoundary, Loader, ScrollToTop
├── features/     Redux slices (non-API state) only
├── hooks/        Custom hooks only (useInView, useScrollY, useDebounce)
├── pages/        Page components only — composed of components, no raw HTML
├── routes/       AppRoutes.jsx, ProtectedRoute.jsx only
├── utils/        Pure functions only — no side effects, no API calls
└── constants/    Static data, nav config, enums only
```

### Rule 4.3 — server/ folder structure is fixed
```
server/src/
├── config/       DB, Cloudinary, email config only
├── controllers/  Thin layer — receive, call service, respond only
├── middleware/   Middleware functions only
├── models/       Mongoose schemas only
├── routes/       Route definitions only — no logic
├── services/     Business logic only — all DB calls go through services
└── utils/        Pure server utilities only
```

### Rule 4.4 — One responsibility per file
- Controllers call services. Controllers do NOT query MongoDB directly.
- Services contain business logic. Services do NOT call `res.json()`.
- Routes define paths and middleware chains. Routes do NOT contain logic.

### Rule 4.5 — Shared folder rules
- `shared/` contains only: TypeScript types, Zod schemas, pure utility functions, constants
- No React code in shared/. No Express code in shared/.
- Both client and admin can import from shared/.

---

## 5. Git Workflow & Branching

### Branch Strategy
```
main          ← Production. Protected. Deploys automatically to prod.
develop       ← Integration branch. All feature branches merge here.
feature/*     ← New features: feature/course-filter-ui
fix/*         ← Bug fixes: fix/cert-verify-404
hotfix/*      ← Emergency prod fixes: hotfix/api-rate-limit-crash
chore/*       ← Config, deps, docs: chore/update-eslint-config
```

### Commit Message Convention (Conventional Commits)
```
<type>(<scope>): <short description>

Types:
  feat     — new feature
  fix      — bug fix
  docs     — documentation only
  style    — formatting (no logic change)
  refactor — code change that is not a fix or feature
  test     — adding/updating tests
  chore    — build process, deps, config
  perf     — performance improvement
  ci       — CI/CD configuration

Examples:
  feat(courses): add category filter with Framer Motion stagger
  fix(auth): refresh token not clearing on logout
  docs(api): add certificate verify endpoint example
  chore(deps): update framer-motion to 11.3.0
  perf(images): add Intersection Observer lazy loading to gallery
```

### PR Process
1. Create branch from `develop`
2. Work in small, focused commits
3. Run `npm test && npm run lint` before pushing
4. Open PR to `develop` with description linking to the story (e.g., S4-06)
5. At least one other person reviews (or self-review checklist if solo)
6. Squash merge into `develop`
7. `develop` → `main` merge triggers production deploy via CI/CD

### Rules
- **Never commit directly to `main`**
- **Never commit `.env` files** — only `.env.example`
- Commit early and often — small commits are better than large ones
- Each PR should solve exactly one story from the Sprint Plan

---

## 6. Coding Standards & Conventions

### 6.1 ESLint + Prettier (enforced in CI)
```js
// .eslintrc.js (root)
module.exports = {
  extends: ['eslint:recommended', 'plugin:react/recommended',
            'plugin:react-hooks/recommended', 'plugin:jsx-a11y/recommended'],
  rules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-unused-vars': 'error',
    'react/prop-types': 'off',       // Using Zod/JSDoc instead
    'jsx-a11y/alt-text': 'error',
    'jsx-a11y/aria-props': 'error',
  },
};

// .prettierrc
{ "singleQuote": true, "semi": true, "tabWidth": 2, "trailingComma": "es5",
  "printWidth": 100, "arrowParens": "always" }
```

### 6.2 Naming Conventions
| Item | Convention | Example |
|------|-----------|---------|
| React components | PascalCase | `CourseCard.jsx` |
| Hooks | camelCase with `use` prefix | `useInView.js` |
| Utilities | camelCase | `formatDate.js` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_UPLOAD_SIZE` |
| CSS classes | kebab-case (Tailwind) | `neu-card`, `hero-section` |
| API routes | kebab-case nouns | `/api/placed-students` |
| Mongoose models | PascalCase singular | `Course`, `Admission` |
| DB collections | camelCase plural (auto by Mongoose) | `courses`, `admissions` |
| Environment vars | SCREAMING_SNAKE_CASE | `MONGO_URI`, `JWT_SECRET` |
| Git branches | kebab-case with type prefix | `feature/mega-menu` |

### 6.3 JavaScript Style Rules
```js
// ✅ Always use async/await (never .then().catch() chains)
const course = await Course.findOne({ slug });

// ✅ Always destructure props
const CourseCard = ({ title, duration, fees, slug }) => { ... };

// ✅ Always use optional chaining
const fee = course?.fees?.lumpsum ?? 0;

// ✅ Use nullish coalescing, not ||, for defaults
const limit = req.query.limit ?? 12;

// ✅ Arrow functions for callbacks
courses.map((course) => <CourseCard key={course._id} course={course} />)

// ❌ Never use var
var x = 1; // WRONG

// ❌ Never mutate state directly in Redux
state.courses.push(newCourse); // WRONG — use immer via RTK

// ❌ Never hardcode strings that belong in constants
if (user.role === 'admin') // WRONG — use ROLES.ADMIN constant
```

### 6.4 React Component Rules
```jsx
// ✅ CORRECT component structure
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { itemVariants } from '../../utils/motionVariants';

// JSDoc for props (required on shared components)
/**
 * @param {{ course: Course, onClick?: () => void }} props
 */
export const CourseCard = ({ course, onClick }) => {
  // 1. Hooks at the top
  const [isExpanded, setIsExpanded] = useState(false);

  // 2. Derived values
  const feeDisplay = `₹${course.fees.lumpsum.toLocaleString('en-IN')}`;

  // 3. Handlers
  const handleClick = () => { setIsExpanded(true); onClick?.(); };

  // 4. Early returns for loading/error states
  if (!course) return <CourseCardSkeleton />;

  // 5. JSX
  return (
    <motion.article
      variants={itemVariants}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.97 }}
      className="neu-card p-6 cursor-pointer"
      role="article"
      aria-label={`${course.title} course`}
      onClick={handleClick}
    >
      <h3 className="text-xl font-semibold text-primary-800">{course.title}</h3>
      <p className="text-sm text-gray-500 mt-1">{course.duration} · {feeDisplay}</p>
    </motion.article>
  );
};
```

### 6.5 Server Controller Rules
```js
// ✅ CORRECT controller structure
// controllers/course.controller.js
import { asyncHandler } from '../utils/asyncHandler.js';
import { CourseService } from '../services/course.service.js';
import { successResponse } from '../utils/apiResponse.js';

export const getCourses = asyncHandler(async (req, res) => {
  const { page = 1, limit = 12, category, isActive = true } = req.query;
  const result = await CourseService.getAll({ page, limit, category, isActive });
  res.json(successResponse('Courses fetched', result.data, result.pagination));
});

// ❌ WRONG — controller doing DB work directly
export const getCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({ isActive: true }); // ← DB call in controller
  res.json({ success: true, data: courses });
});
```

---

## 7. Responsive Design — Mobile-First Rules

### 7.1 The Golden Rule
> **Write mobile CSS first. Add larger-screen CSS with `sm:`, `md:`, `lg:`, `xl:` prefixes.**

```jsx
// ✅ CORRECT — mobile-first
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

// ❌ WRONG — desktop-first
<div className="grid grid-cols-4 sm:grid-cols-2 max-sm:grid-cols-1 gap-6">
```

### 7.2 Breakpoint Rules
| Breakpoint | Width | Use For |
|-----------|-------|---------|
| (default) | 0–639px | Mobile phones — base styles |
| `sm:` | 640px+ | Large phones, small tablets |
| `md:` | 768px+ | Tablets (iPad portrait) |
| `lg:` | 1024px+ | Laptops, iPad landscape |
| `xl:` | 1280px+ | Desktops |
| `2xl:` | 1536px+ | Wide desktops |

### 7.3 Layout Rules Per Breakpoint
```
Grids:
  Course cards:   1 col → sm:2 col → lg:3 col → xl:4 col
  Blog cards:     1 col → md:2 col → lg:3 col
  Admin tables:   horizontal scroll on mobile (overflow-x-auto)
  Gallery:        2 col → sm:3 col → lg:4 col

Typography:
  Hero heading:   text-3xl → md:text-5xl → lg:text-6xl
  Section heading:text-2xl → md:text-3xl
  Body:           text-base (always 16px — never smaller)

Spacing:
  Section padding:py-12 → md:py-16 → lg:py-24
  Container:      px-4 → sm:px-6 → lg:px-8, max-w-screen-xl mx-auto

Navigation:
  < lg: Hamburger icon → mobile drawer (Framer Motion slide-in)
  ≥ lg: Full horizontal nav + Mega Menu dropdown

Sidebar (Admin):
  < xl: Icon-only collapsed (always)
  ≥ xl: Expandable — expanded default, collapsible by user
```

### 7.4 Touch & Mobile UX Rules
- **Minimum tap target size: 44×44px** — all buttons, links, icons
- **No hover-only interactions** — all hover states must also work on tap/focus
- **Swipeable carousels** — use Swiper.js; not CSS-only scrolling
- **WhatsApp button** — always visible, fixed position, bottom-right, z-index max
- **Forms on mobile** — inputs must use correct `type` attribute (tel, email, number) to trigger correct keyboard
- **Spline 3D** — hidden on `< md` (too heavy for mobile), replaced with static image or CSS animation
- **Parallax** — disabled on `< md` (use `window.innerWidth > 768` check before adding scroll listener)
- **GSAP animations** — all wrapped in `ScrollTrigger` with mobile breakpoint checks

### 7.5 Required Test Sizes (Before Every PR)
Test each changed page at these exact widths in Chrome DevTools:
```
375px  — iPhone SE (smallest supported)
390px  — iPhone 15
768px  — iPad portrait
1024px — iPad landscape / small laptop
1280px — desktop standard
```

### 7.6 Image Rules for Responsive
```jsx
// ✅ ALWAYS use Cloudinary transformations for responsive images
const getImageUrl = (publicId, width) =>
  `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/w_${width},f_auto,q_auto/${publicId}`;

// Use srcSet for responsive images
<img
  src={getImageUrl(photo.publicId, 400)}
  srcSet={`
    ${getImageUrl(photo.publicId, 400)} 400w,
    ${getImageUrl(photo.publicId, 800)} 800w,
    ${getImageUrl(photo.publicId, 1200)} 1200w
  `}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  alt={photo.altText}
  loading="lazy"
/>
```

---

## 8. Neumorphism Design Rules

### 8.1 Core Tokens (import from Tailwind config — never hardcode)
```css
/* These are the ONLY valid neumorphic surface values */
--neu-bg:           #e8edf2;          /* All card/input backgrounds */
--neu-shadow-light: #ffffff;          /* Light shadow (top-left) */
--neu-shadow-dark:  #c5ccd5;          /* Dark shadow (bottom-right) */
--neu-radius:       16px;             /* Standard card radius */
```

### 8.2 Three Valid Shadow States
```css
/* RAISED — default card, button */
box-shadow: 8px 8px 16px #c5ccd5, -8px -8px 16px #ffffff;

/* PRESSED — active button, focused input */
box-shadow: inset 4px 4px 8px #c5ccd5, inset -4px -4px 8px #ffffff;

/* HOVER — card on hover */
box-shadow: 12px 12px 24px #c5ccd5, -12px -12px 24px #ffffff;
```

### 8.3 Usage Rules
- **Cards** always use RAISED state; transition to HOVER on `:hover`
- **Buttons** start RAISED, transition to PRESSED on `:active` / `whileTap`
- **Inputs** always use PRESSED state (inset) to look "recessed"
- **Background** of ANY neumorphic element must be `#e8edf2` — not white, not gray
- **Never use neumorphism for text** — only surfaces (cards, buttons, inputs)
- **Never use neumorphism on dark backgrounds** — it only works on the `#e8edf2` base
- **Dark mode** has its own separate token set (`--neu-bg-dark: #1e2530`)

### 8.4 Tailwind Class Aliases (use these)
```jsx
// ✅ Use Tailwind aliases
<div className="bg-neu-bg rounded-neu shadow-neu hover:shadow-neu-hover transition-shadow duration-300">

// ❌ Never hardcode shadows in JSX style props
<div style={{ boxShadow: '8px 8px 16px #c5ccd5' }}>
```

---

## 9. Animation System Rules

### 9.1 Tool Selection Chart
| Animation Type | Use | Never Use Instead |
|---------------|-----|-----------------|
| Page transitions | Framer Motion `AnimatePresence` | CSS transitions |
| Component mount/unmount | Framer Motion `AnimatePresence` | conditional rendering with no animation |
| Shared element (card → detail) | Framer Motion `layoutId` | manual position calculation |
| Hover / tap / drag gestures | Framer Motion `whileHover`, `whileTap`, `whileDrag` | CSS `:hover` alone |
| List stagger | Framer Motion `staggerChildren` in `variants` | manual `animationDelay` |
| Scroll-triggered pinning | GSAP `ScrollTrigger` with `pin: true` | custom scroll math |
| Complex scroll timeline | GSAP `ScrollTrigger` timeline | requestAnimationFrame |
| Simple scroll reveals | AOS data attributes | Framer Motion (overkill) |
| Lazy load trigger | Intersection Observer API | scroll event listeners |
| Hero parallax | native scroll listener + `translateY` | GSAP (too heavy for this) |
| 3D hero element | Spline (`@splinetool/react-spline`) | Three.js (too complex) |

### 9.2 Framer Motion Rules

#### All variants live in one file
```ts
// client/src/utils/motionVariants.ts  ← SINGLE SOURCE OF TRUTH

// Page transition
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0,0,0.2,1] } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.25 } },
};

// Stagger container
export const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

// Stagger item
export const itemVariants = {
  hidden:  { opacity: 0, y: 30, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0,0,0.2,1] } },
};

// Modal backdrop
export const backdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
};

// Modal content
export const modalVariants = {
  initial: { opacity: 0, scale: 0.92, y: 24 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 340, damping: 28 } },
  exit:    { opacity: 0, scale: 0.95, transition: { duration: 0.18 } },
};

// Sidebar
export const sidebarVariants = {
  expanded:  { width: 260, transition: { duration: 0.3, ease: [0.4,0,0.2,1] } },
  collapsed: { width: 64,  transition: { duration: 0.3, ease: [0.4,0,0.2,1] } },
};
export const sidebarLabelVariants = {
  expanded:  { opacity: 1, x: 0,   transition: { delay: 0.1, duration: 0.2 } },
  collapsed: { opacity: 0, x: -10, transition: { duration: 0.15 } },
};

// Slide-in drawer (mobile nav)
export const drawerVariants = {
  closed: { x: '-100%', transition: { duration: 0.3, ease: [0.4,0,1,1] } },
  open:   { x: 0,       transition: { duration: 0.3, ease: [0,0,0.2,1] } },
};
```

#### AnimatePresence rules
```jsx
// ✅ CORRECT — AnimatePresence wraps the conditional element
<AnimatePresence mode="wait">
  {isOpen && (
    <motion.div key="modal" variants={modalVariants} initial="initial" animate="animate" exit="exit">
      {content}
    </motion.div>
  )}
</AnimatePresence>

// ✅ CORRECT — page transitions
<AnimatePresence mode="wait">
  <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <Routes location={location}>{/* routes */}</Routes>
  </motion.div>
</AnimatePresence>

// ❌ WRONG — forgetting the key prop on AnimatePresence child
<AnimatePresence><motion.div>{content}</motion.div></AnimatePresence>
```

#### layoutId rules
```jsx
// ✅ layoutId must be globally unique — use entity ID
// CourseCard.jsx
<motion.div layoutId={`course-${course._id}`}>

// CourseDetail.jsx
<motion.div layoutId={`course-${course._id}`}>  // ← Same ID = shared transition

// ❌ WRONG — non-unique layoutId
<motion.div layoutId="course-card">  // breaks when multiple cards render
```

### 9.3 GSAP Rules
```js
// ✅ ALWAYS register ScrollTrigger before using it
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// ✅ ALWAYS clean up in useEffect return
useEffect(() => {
  const ctx = gsap.context(() => {
    // All GSAP code here
    ScrollTrigger.create({ trigger: '.section', pin: true, ... });
  }, containerRef);
  return () => ctx.revert(); // ← Required cleanup
}, []);

// ✅ ALWAYS check for mobile before ScrollTrigger
useEffect(() => {
  if (window.innerWidth < 768) return; // ← Skip on mobile
  const ctx = gsap.context(() => { ... }, ref);
  return () => ctx.revert();
}, []);
```

### 9.4 AOS Rules
```js
// Initialize ONCE in main.jsx only
import AOS from 'aos';
import 'aos/dist/aos.css';
AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 80 });

// Usage — only for non-critical reveals (NOT on hero, NOT on nav)
<div data-aos="fade-up" data-aos-delay="100">...</div>
<div data-aos="zoom-in" data-aos-delay="200">...</div>

// ✅ Allowed AOS animations
// fade-up, fade-down, fade-left, fade-right, zoom-in, flip-up

// ❌ Never use AOS on
// Hero section (use Spline + Framer Motion)
// Navigation (use Framer Motion)
// Course cards (use Framer Motion stagger)
// Anything that needs exit animation (AOS has no exit)
```

### 9.5 Intersection Observer Rules
```ts
// client/src/hooks/useInView.ts — use this hook, don't write IntersectionObserver inline
export function useInView(threshold = 0.15, once = true) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.unobserve(el);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, once]);
  return { ref, inView };
}

// ✅ Use for: lazy image loading, section reveals, stats counter trigger
// ❌ Don't use for: elements that need precise scroll position (use GSAP)
```

### 9.6 Reduced Motion Rule (MANDATORY)
```css
/* Must be in global CSS */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```
```js
// In Framer Motion — check before animating
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const variants = prefersReducedMotion ? {} : pageVariants;
```

---

## 10. UI Component Rules

### 10.1 Header — Sticky Floating
```
Behaviour rules:
  - Position: fixed top-0 left-0 right-0
  - Default state: transparent background, white text (over hero)
  - Scrolled state (after 80px): bg-white/90 backdrop-blur-md shadow-md, dark text
  - Transition: background + shadow animate smoothly (duration-300)
  - Z-index: var(--z-sticky) = 200
  - Height: 64px mobile / 72px desktop
  - Entry animation: slides down from -80px on mount (Framer Motion, once only)
  - Logo: always visible; links to homepage
  - Desktop: full nav links + Mega Menu trigger
  - Mobile (< lg): hamburger icon only → opens MobileDrawer
```

### 10.2 Mega Menu
```
Rules:
  - Only on Courses nav item (desktop only, ≥ lg)
  - Trigger: hover OR keyboard focus on "COURSES" link
  - Animation: AnimatePresence fade-down (opacity 0→1, y -12→0, 200ms)
  - Layout: 3 columns — Computer Courses | University Courses | Quick Links
  - Each item: icon + title + short description
  - Close on: click outside, ESC key, mouse leaving menu area
  - Accessibility: role="navigation", aria-expanded, keyboard navigation
  - NEVER show on mobile — use drawer instead
```

### 10.3 Mobile Drawer
```
Rules:
  - Trigger: hamburger button in header (< lg)
  - Animation: Framer Motion slide from left (-100% → 0), 300ms ease-out
  - Backdrop: semi-transparent overlay (bg-black/50) animates with drawer
  - Close on: backdrop click, X button, ESC key, link click
  - Content: all nav links + social icons + contact info
  - Z-index: var(--z-overlay) = 300
  - Width: 80vw max 320px
  - Focus trap: active while open (use Radix Dialog or custom)
```

### 10.4 Collapsible Sidebar (Admin only)
```
Rules:
  - State: stored in localStorage key 'sidebar-collapsed'
  - Expanded width: 260px (shows icon + label)
  - Collapsed width: 64px (shows icon only)
  - Animation: Framer Motion motion.aside with sidebarVariants
  - Labels: fade out with sidebarLabelVariants on collapse
  - Tooltip on collapsed: Radix Tooltip showing label on hover
  - Active route: highlighted with primary-800 bg
  - Mobile (< xl): always icon-only (no toggle option)
```

### 10.5 Modal / Dialog
```
Rules:
  - Base: Radix Dialog primitive (handles focus trap, ARIA, scroll lock)
  - Animation: Framer Motion via asChild — backdropVariants + modalVariants
  - Backdrop: fixed inset-0, bg-black/40, backdrop-blur-sm
  - Content: centered, max-w-lg, neu-card styling
  - Close: X button top-right, backdrop click, ESC key
  - Never use for: simple confirmations (use inline toast instead)
  - Always use for: forms, detail views, image lightbox
```

### 10.6 Toast Notifications
```
Rules:
  - Library: React Toastify
  - Position: bottom-right (both desktop and mobile)
  - Duration: 4000ms auto-close (errors: 6000ms, no auto-close)
  - Styling: neumorphic (custom CSS override — see Design-System.md)
  - Types: success (green), error (red), info (blue), warning (orange)
  - NEVER show more than 3 toasts simultaneously
  - Always show toast on: form submission success, error, copy-to-clipboard
  - NEVER show toast on: page loads, navigation, data fetching (use skeleton instead)
```

### 10.7 Skeleton Loaders
```
Rules:
  - Show IMMEDIATELY when data is loading (not a spinner, not blank)
  - Must match the EXACT layout of the content it replaces
  - Animation: shimmer (CSS gradient animation — see Design-System.md)
  - Required on: CourseGrid, BlogList, PlacementTable, AdminTable, Dashboard stats
  - Colour: matches neumorphic bg (#e8edf2 gradient to #f0f4f8)
  - Never use for: page transitions (use Framer Motion)
  - Never use spinner where skeleton can be used
```

### 10.8 Sticky Scroll Sections (GSAP pin)
```
Rules:
  - Use ONLY for storytelling/narrative sections (About timeline, milestone counter)
  - Must have explicit end point (pinSpacing: true to push content down)
  - Always clean up with ctx.revert() on unmount
  - NEVER pin navigation or interactive elements
  - MUST include mobile bypass (< 768px: no pinning)
  - Test on Safari — GSAP ScrollTrigger has Safari quirks with pin
```

---

## 11. API Design Rules

### 11.1 Every endpoint must
```js
// 1. Have Joi validation middleware before controller
router.post('/admissions', validate(admissionSchema), create);

// 2. Use asyncHandler wrapper
export const create = asyncHandler(async (req, res) => { ... });

// 3. Return standard envelope
res.status(201).json(successResponse('Admission created', data));

// 4. Never return sensitive fields
// In Mongoose query: .select('-password -__v')
// In Joi output schema: strip sensitive fields

// 5. Log the action
logger.info('Admission created', { regNo: admission.regNo, ip: req.ip });
```

### 11.2 Route naming rules
```
GET    /api/{resource}           — list with pagination + filters
GET    /api/{resource}/:id       — single item by ID
GET    /api/{resource}/:slug     — single item by slug (public pages)
POST   /api/{resource}           — create
PUT    /api/{resource}/:id       — full update
PATCH  /api/{resource}/:id       — partial update / status change
DELETE /api/{resource}/:id       — soft delete (set isActive: false)
GET    /api/{resource}/verify/:code — public verification
```

### 11.3 HTTP Status codes — use correctly
```
200 — OK (GET success, PATCH success)
201 — Created (POST success)
400 — Bad Request (validation failed)
401 — Unauthorized (no/invalid token)
403 — Forbidden (valid token, wrong role)
404 — Not Found
409 — Conflict (duplicate unique field)
413 — Payload Too Large (file size)
429 — Too Many Requests (rate limited)
500 — Internal Server Error (unexpected)
```

---

## 12. Database Rules

### 12.1 Schema rules
- All schemas must have `{ timestamps: true }` option
- Never use `{ strict: false }` — always define fields explicitly
- Use `select: false` on sensitive fields (password, tokens)
- Use `trim: true` on all string fields
- Use `lowercase: true` on email and slug fields
- Use `unique: true` only with a corresponding index definition

### 12.2 Query rules
```js
// ✅ Always limit results
Course.find(filter).limit(limit).skip(skip).lean();

// ✅ Use .lean() for read-only queries (returns plain JS objects, faster)
Course.findOne({ slug }).lean();

// ✅ Never fetch all documents without limit
Course.find({}); // ❌ WRONG — always add .limit()

// ✅ Always add pagination to list endpoints
const skip = (page - 1) * limit;
const [data, total] = await Promise.all([
  Course.find(filter).limit(limit).skip(skip).lean(),
  Course.countDocuments(filter),
]);

// ✅ Use indexes — every filtered field must be indexed
// Check: if you filter by X, there must be an index on X in the schema
```

### 12.3 Soft delete rule
```js
// NEVER hard-delete production records
// ✅ Soft delete
await Course.findByIdAndUpdate(id, { isActive: false });

// ❌ NEVER in production
await Course.findByIdAndDelete(id);
```

---

## 13. Security Rules

> **See full details in `docs/04-security/Security-Requirements.md`**

### Non-negotiable checklist for every PR:
- [ ] No secrets or API keys in any committed file
- [ ] No `eval()` calls anywhere
- [ ] All user inputs validated with Joi before hitting controller
- [ ] File uploads check MIME type AND extension — not just extension
- [ ] New routes on admin paths include both `verifyToken` and `requireRole` middleware
- [ ] No sensitive data (phone, email, address) returned in public GET endpoints
- [ ] Rate limiting applied to all new form-submission endpoints
- [ ] CORS origins not widened beyond the approved list

---

## 14. Testing Requirements

> **See full details in `docs/06-testing/Test-Plan.md`**

### Required before merging to `develop`:
- [ ] Unit test written for any new utility function
- [ ] Supertest test covers any new API endpoint
- [ ] No existing tests broken (`npm test` passes)
- [ ] ESLint passes with zero errors (`npm run lint`)
- [ ] Manual test at 375px and 1280px screen widths

### Required before merging to `main` (go-live):
- [ ] All E2E Playwright tests pass
- [ ] Lighthouse mobile score ≥ 80 on Home page
- [ ] Zero axe-core critical violations on changed pages
- [ ] `npm audit` shows zero HIGH or CRITICAL vulnerabilities

---

## 15. Performance Requirements

| Metric | Minimum | Target |
|--------|---------|--------|
| Lighthouse Performance (mobile) | 75 | 85+ |
| Lighthouse Accessibility | 90 | 95+ |
| Lighthouse SEO | 90 | 95+ |
| LCP | < 3s | < 2.5s |
| CLS | < 0.15 | < 0.1 |
| JS Bundle (initial) | < 200KB gz | < 150KB gz |
| API response time (p95) | < 800ms | < 400ms |
| Image format | WebP | WebP via Cloudinary |

### Performance checklist per PR:
- [ ] New images go through Cloudinary (not raw uploads)
- [ ] New page components use `React.lazy()` + `Suspense`
- [ ] New list components show Skeleton while loading
- [ ] New scroll listeners use `{ passive: true }`
- [ ] No `useEffect` with missing dependency arrays (causes re-renders)
- [ ] No inline function definitions in JSX render (causes re-renders)

---

## 16. Task Checklist — Before Every Commit

Run this before every `git commit`:

```bash
# 1. Lint — must be zero errors
npm run lint

# 2. Tests — all must pass
npm test

# 3. Build check — must succeed
npm run build

# 4. Manual check
# - Open localhost:5173 at 375px width
# - Test the feature you just built
# - Check browser console — zero errors

# 5. Files check
git status  # No .env files. No node_modules. No .DS_Store.

# 6. Commit message follows Conventional Commits format
# feat(scope): description
```

---

## 17. Definition of Done

A story/task is **DONE** when ALL of the following are true:

### Code
- [ ] Feature implemented as specified in PRD acceptance criteria
- [ ] Code follows all conventions in this document
- [ ] No hardcoded values — all config from env vars or constants
- [ ] No `console.log` left in production code

### Responsive
- [ ] Works correctly at 375px (no overflow, no broken layout)
- [ ] Works correctly at 768px
- [ ] Works correctly at 1280px
- [ ] All interactive elements are keyboard accessible

### Animation
- [ ] All Framer Motion variants imported from `motionVariants.ts`
- [ ] AnimatePresence used for all mount/unmount animations
- [ ] Reduced motion media query respected
- [ ] No jank — animations run at 60fps (check Chrome Performance tab)

### API
- [ ] Endpoint returns standard response envelope
- [ ] Joi validation rejects invalid inputs with 400
- [ ] Correct HTTP status codes used
- [ ] Action logged via Winston

### Testing
- [ ] Unit/integration test written and passing
- [ ] Manual test performed on mobile (375px) and desktop (1280px)
- [ ] No new axe-core violations introduced

### Documentation
- [ ] If a new API endpoint was added: `docs/03-technical/API.md` updated
- [ ] If a new env var was added: `.env.example` updated
- [ ] If a new DB collection or field was added: `docs/03-technical/Database.md` updated

### Review
- [ ] PR opened with description referencing the sprint story ID
- [ ] Self-reviewed — PR diff checked line by line
- [ ] CI/CD pipeline green (lint + test + build)
