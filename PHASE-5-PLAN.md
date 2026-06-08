# DCC Infotech — Phase 5 Integrations Build Plan
**Version:** 1.0 | **Date:** June 2026  
**Reference:** PHASE-PLAN.md — Phase 5 Integrations (Weeks 13–14)

---

## Phase 5 Objective
Wire up all third-party integrations, complete UX polish, and ensure the public site is production-ready: Google Analytics 4 event tracking, sitemap + robots.txt, announcement bar rendering, SEO finalisation, and performance optimisations.

## Prerequisites
- Phase 4 exit verification passed ✅
- GA4 Measurement ID available (`G-XXXXXXXXXX`)
- Google Search Console access configured
- All Phase 3 + Phase 4 pages functioning correctly

---

## Step-by-Step Build Plan

### Step 1 — Google Analytics 4 Integration (client/)

**File:** `client/src/utils/analytics.js`
```js
import ReactGA from 'react-ga4';

const GA_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID;

export const initGA = () => {
  if (GA_ID && import.meta.env.PROD) ReactGA.initialize(GA_ID);
};

export const trackPageView = (path) => {
  if (!GA_ID || !import.meta.env.PROD) return;
  ReactGA.send({ hitType: 'pageview', page: path });
};

export const trackEvent = (category, action, label) => {
  if (!GA_ID || !import.meta.env.PROD) return;
  ReactGA.event({ category, action, label });
};
```

**Install:** `npm install react-ga4` in client/

**Wire into App.jsx** — add `useEffect` tracking `location.pathname`:
```js
useEffect(() => {
  initGA();
}, []);

useEffect(() => {
  trackPageView(location.pathname + location.search);
}, [location]);
```

**Explicit events to track** (add to each component):
```js
// WhatsAppCTA.jsx onClick
trackEvent('CTA', 'whatsapp_click', 'floating_button');

// NewAdmission.jsx — step 1 mount
trackEvent('Admission', 'form_start', 'step_1');

// NewAdmission.jsx — on successful submit
trackEvent('Admission', 'form_submitted', 'success');

// CertVerify.jsx — on verify button click
trackEvent('Certificate', 'verify_attempt', 'search');

// Contact.jsx — on successful submit
trackEvent('Enquiry', 'form_submitted', 'contact_page');

// CourseDetail.jsx — on mount
trackEvent('Course', 'detail_viewed', course.slug);

// FranchisePage.jsx — on form submit
trackEvent('Franchise', 'apply_start', 'form_open');
```

---

### Step 2 — Announcement Bar (public site)

**File:** `client/src/components/common/AnnouncementBar.jsx`
```jsx
import { useGetPublicSettingsQuery } from '../../api/settingsApi';
import { X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const AnnouncementBar = () => {
  const [dismissed, setDismissed] = useState(false);
  const { data: settings } = useGetPublicSettingsQuery();
  const bar = settings?.data?.announcement_bar;

  if (!bar?.show || !bar?.text || dismissed) return null;

  const COLORS = {
    info:    'bg-primary-800 text-white',
    warning: 'bg-warning text-white',
    success: 'bg-success text-white',
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className={`${COLORS[bar.type] || COLORS.info} text-center text-sm py-2 px-10 relative`}
          role="banner"
        >
          {bar.text}
          <button
            onClick={() => setDismissed(true)}
            className="absolute right-3 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100"
            aria-label="Dismiss announcement"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
```

**Wire into MainLayout.jsx** — add `<AnnouncementBar />` above `<Header />`.

---

### Step 3 — Sitemap & robots.txt (client/public/)

**File:** `client/public/robots.txt`
```
User-agent: *
Allow: /
Disallow: /admission/verify
Disallow: /certificate/verify

Sitemap: https://www.dccinfotech.com/sitemap.xml
```

**File:** `client/public/sitemap.xml` (static starter — update when courses are seeded)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.dccinfotech.com/</loc><priority>1.0</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/courses</loc><priority>0.9</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/admission</loc><priority>0.9</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/about</loc><priority>0.7</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/contact</loc><priority>0.7</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/placement</loc><priority>0.7</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/gallery</loc><priority>0.6</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/franchise</loc><priority>0.6</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.dccinfotech.com/blog</loc><priority>0.8</priority><changefreq>weekly</changefreq></url>
</urlset>
```

**Dynamic sitemap endpoint** (server/src/routes/sitemap.routes.js — optional enhancement):
```js
// GET /api/sitemap — returns XML with all course slugs + blog slugs
// Fetch Course.find({isActive:true}).select('slug') and Blog.find({isPublished:true}).select('slug')
// Return Content-Type: application/xml
```

---

### Step 4 — Performance: `og-default.jpg` + favicon

**Action:** Place these files in `client/public/`:
- `client/public/favicon.svg` — DCC Infotech logo SVG
- `client/public/og-default.jpg` — 1200×630 Open Graph default image
- `client/public/logo.png` — Institute logo (referenced in Header)

These are design deliverables — coordinate with client for actual logo files.

---

### Step 5 — React GA4 install + vite env wiring

```bash
cd client && npm install react-ga4
```

**client/.env.production** (add line):
```
VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
```

In Vercel dashboard: add `VITE_GA4_MEASUREMENT_ID` to environment variables for the client project.

---

### Step 6 — Certificate QR + PDF (server — already built, verify works)

The `CertificateService.issue()` already generates:
- QR code PNG via `qrcode` npm
- A4 landscape PDF via `pdfkit`
- Both uploaded to Cloudinary under `dccinfotech/certificates/`

**Verification test** (run after Phase 4 is live):
```bash
# 1. Issue a certificate from admin panel
# 2. Check qrCodeUrl appears in DB
# 3. Scan QR → should open /certificate/verify?cert=DCC-CERT-YYYY-NNNN
# 4. Download PDF → should open A4 landscape certificate
```

If pdfkit font rendering looks off, add font file:
```js
// In generateCertPDF(), switch from Helvetica to a custom embedded font:
doc.font('path/to/Poppins-Bold.ttf').fontSize(32).text('DCC INFOTECH', { align: 'center' });
```

---

### Step 7 — WhatsApp CTA analytics wiring

In `client/src/components/layout/WhatsAppCTA.jsx`, add the `trackEvent` call:
```jsx
import { trackEvent } from '../../utils/analytics.js';

// In the <motion.a> onClick:
onClick={() => trackEvent('CTA', 'whatsapp_click', 'floating_button')}
```

---

### Step 8 — Lighthouse CI configuration

**File:** `client/lighthouserc.js`
```js
module.exports = {
  ci: {
    collect: {
      url: ['http://localhost:5173/'],
      startServerCommand: 'npm run preview',
      startServerReadyPattern: 'Local',
    },
    assert: {
      assertions: {
        'categories:performance':    ['warn',  { minScore: 0.75 }],
        'categories:accessibility':  ['error', { minScore: 0.90 }],
        'categories:best-practices': ['warn',  { minScore: 0.90 }],
        'categories:seo':            ['warn',  { minScore: 0.90 }],
      },
    },
    upload: { target: 'temporary-public-storage' },
  },
};
```

```bash
npm install -g @lhci/cli
lhci autorun --config=client/lighthouserc.js
```

---

### Step 9 — Accessibility audit pass

Run `axe-core` in Playwright across all pages. Critical items to fix before go-live:

| Check | Component | Fix |
|-------|-----------|-----|
| Images with no alt | CourseCard thumbnail, Gallery grid | Add `alt={course.title}` or `alt={img.altText}` |
| Buttons with no label | WhatsAppCTA, BackToTop | Verify `aria-label` present |
| Form inputs with no label | All form fields | Use `<label>` or `aria-label` |
| Color contrast | Gray-400 text on neu-bg | Test in DevTools → may need to darken to gray-600 |
| Focus visible | All interactive elements | Add `focus-visible:ring-2 focus-visible:ring-primary-600` |
| Modal focus trap | MobileDrawer | Verify ESC closes, focus returns to trigger |
| Skip link | Main layout | Add `<a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>` |

---

### Step 10 — Final performance checklist

```bash
# Bundle size check
cd client && npm run build && npx vite-bundle-analyzer dist/stats.html
# Target: initial JS < 200KB gzipped

# Image audit — all images must go through Cloudinary
# Check: no local images in client/src/assets/ except SVGs
# Use Cloudinary URL format: res.cloudinary.com/.../f_auto,q_auto/...

# Passive event listeners — all scroll handlers must use { passive: true }
# Check: Header.jsx, HeroSection.jsx, About/AboutUs.jsx

# React.lazy + Suspense — verify all page imports in App.jsx are lazy
# Check: no direct imports of page components in App.jsx

# RTK Query cache — verify no duplicate API calls on revisit
# Open Network tab, navigate away and back → no new /api/courses request
```

---

## Phase 5 File List (~12 files)

| File | Purpose |
|------|---------|
| `client/src/utils/analytics.js` | GA4 init + trackPageView + trackEvent |
| `client/src/components/common/AnnouncementBar.jsx` | RTK Query settings → dismiss-able banner |
| `client/public/robots.txt` | SEO crawl rules |
| `client/public/sitemap.xml` | Static sitemap (update after course seeding) |
| `client/public/favicon.svg` | Browser favicon |
| `client/public/og-default.jpg` | Default OG image (1200×630) |
| `client/public/logo.png` | Institute logo |
| `client/lighthouserc.js` | Lighthouse CI config |
| `server/src/routes/sitemap.routes.js` | Dynamic XML sitemap (optional) |
| Updates to `App.jsx` | Wire GA4 useEffect |
| Updates to `MainLayout.jsx` | Add AnnouncementBar |
| Updates to `WhatsAppCTA.jsx` | Add trackEvent |

---

## Phase 5 Exit Verification

```
Analytics:
□ GA4 Realtime report shows page view on home page visit
□ WhatsApp button click fires 'CTA / whatsapp_click' in GA4 DebugView
□ Admission form submit fires 'Admission / form_submitted' event
□ Certificate verify fires 'Certificate / verify_attempt' event

SEO:
□ robots.txt accessible at https://www.dccinfotech.com/robots.txt
□ sitemap.xml accessible at https://www.dccinfotech.com/sitemap.xml
□ Google Search Console shows no crawl errors after submission
□ Every page has unique <title> and <meta description>
□ Home page has valid JSON-LD EducationalOrganization schema

Announcement bar:
□ Enable bar in admin settings → appears on public site header
□ Dismiss X button hides bar for the session
□ Disable bar → disappears without page reload (RTK cache invalidation)

Certificate QR + PDF:
□ Issue certificate in admin → QR code URL saved to DB
□ Scan QR code on mobile → opens correct verify URL
□ Download PDF → A4 landscape, student name + course + certNo visible

Performance:
□ Lighthouse mobile score ≥ 75 on Home page
□ Initial JS bundle < 200KB gzipped (vite-bundle-analyzer)
□ No console errors or warnings in production build
□ All images served from Cloudinary CDN (no local images)

Accessibility:
□ Zero axe-core critical violations on Home, Courses, Admission pages
□ Tab navigation works on all interactive elements
□ All images have meaningful alt text
□ Skip-to-content link present in MainLayout
```

---

**Say "proceed to Phase 6" to start Testing & QA.**
