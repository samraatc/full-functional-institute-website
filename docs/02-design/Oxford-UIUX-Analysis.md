# UI/UX Reference Analysis — University of Oxford (ox.ac.uk) → DCC Infotech

**Purpose:** map the structural UI/UX patterns of ox.ac.uk's homepage onto DCC Infotech's
landing page, adapted to our neumorphism design system (`#e8edf2`, raised/pressed/hover
shadows) and MERN/CMS architecture. We do **not** copy Oxford's visual identity, copy,
imagery, or logo — only the *information architecture and interaction patterns*, which
are common, non-proprietary conventions for institutional sites.

---

## 1. Patterns observed on ox.ac.uk

| # | Oxford pattern | What it does |
|---|---------------|--------------|
| 1 | Mega-menu primary nav with "supplementary navigation" strip above it (Admissions / News / Research) | Two-tier navigation — quick links for top tasks, full mega-menu for deep IA |
| 2 | Full-bleed video/image hero with a single overlaid headline + campaign CTA | Atmosphere-first hero that establishes brand tone before content |
| 3 | "Start your Oxford journey — search our courses now" — a course-finder bar with an Undergraduate/Graduate toggle, sitting directly on/over the hero banner | Converts hero attention into the #1 user task (find a course) immediately |
| 4 | Three-tile row directly under the hero: Undergraduate admissions / Graduate admissions / Lifelong learning | Routes visitors to the right journey based on who they are |
| 5 | "Latest news" — card grid with thumbnail, date, read-time, topic tags | Keeps the homepage fresh and demonstrates active institution |
| 6 | "Explore the University" — icon-free card grid linking to Colleges / Departments / Libraries / Jobs | Secondary IA surfaced as scannable cards rather than buried in nav |
| 7 | Rich multi-column footer: "Information about" / "Information for" / "Quick links" / "Connect with us" (socials) | One-stop wayfinding for every audience segment at the bottom of every page |
| 8 | Subtle parallax/overlay graphics layered over photography (the rotating "logo-overlay" watermark) | Adds depth and motion without competing with content |

---

## 2. DCC Infotech adaptation map

| Oxford pattern | DCC equivalent (built/updated this session) | Notes |
|---|---|---|
| Supplementary nav strip + mega-menu | Existing `Header` + `MegaMenu` (Courses) + `NAV_LINKS` | Already matches the two-tier convention; left intact |
| Full-bleed atmospheric hero | `HeroSection` rebuilt — `ParallaxBlurImage` (Cloudinary `e_blur` background layer + native-scroll parallax translateY, mobile-bypassed at `≤768px` per §7.4) replacing the flat gradient-only hero | Falls back to the existing primary-gradient when no `heroImagePublicId` is set in Settings |
| Course-finder search bar on the hero | New neumorphic "Start your DCC journey" search card — category toggle (`COURSE_CATEGORIES`) + keyword input + Search CTA, routes to `/courses?category=&q=` | Built with `neu-card`/`neu-input`/`shadow-neu-pressed` tokens, 44px+ tap targets, `role="search"` |
| Three-tile admissions row | New CMS-driven quick-link tile grid (`heroQuickLinks` from Settings, falls back to Computer Courses / University Programs / Placement Support) | `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, Framer Motion stagger via `containerVariants`-style `staggerChildren` |
| "Latest news" card grid | Existing `LatestBlogs` section (already CMS-driven via blogs API) | No change needed — pattern already implemented |
| "Explore the University" grid | Covered by the new quick-link tile grid (same scannable-card convention) + existing `FeaturedCourses` | Avoids a redundant section; keeps the homepage from getting top-heavy |
| Rich multi-column footer | Existing `Footer` component (out of scope to rebuild this session — already present) | Recommend a future pass to add an "Information for" column if site grows |
| Layered/parallax graphics over photography | `ParallaxBlurImage` applies the same depth technique site-wide (any image can opt in) | Uses native scroll listener + `{ passive: true }`, never GSAP, per §9.1 |

---

## 3. Logo

Oxford's actual coat-of-arms/logotype is a registered, copyrighted mark and was **not**
reproduced. Instead, `client/src/components/common/Logo.jsx` introduces an **original**
DCC mark: a rounded shield silhouette (the *structural idea* most institutions use —
a crest as primary mark) containing an open-book + circuit-node motif that signals
"education + technology." Palette uses the existing `primary`/`neu` tokens; a `light`
variant is provided for use over dark/photographic hero backgrounds and a `dark`
variant for the scrolled header state.

---

## 4. CMS / admin-editable audit

All new homepage content reads from the existing `useGetPublicSettingsQuery` (Settings
API, `group: 'ui'`) so editors can update copy without a deploy:

- `ui.heroHeadline`, `ui.heroSubtext` — hero title/body copy
- `ui.heroImagePublicId`, `ui.heroImageAlt` — Cloudinary-backed parallax banner
- `ui.heroQuickLinks` — array of `{ title, description, href }` tiles

If these keys are absent, the components fall back to sensible static defaults so the
page never breaks for a fresh install — but once an editor adds them via
`PUT /api/settings/:key` (Settings → UI group in the admin panel), the homepage updates
immediately through RTK Query cache invalidation (`invalidatesTags: ['Settings']`).

**Action item for admins:** add `heroImagePublicId`, `heroHeadline`, `heroSubtext`, and
`heroQuickLinks` rows under the `ui` settings group via the existing Site Settings page
(`admin/src/pages/Settings/SiteSettings.jsx`) to take full control of the new hero.

---

## 5. What was intentionally not copied

- Oxford's typography, color palette, photography, video loops, and copy — replaced
  with DCC's neumorphism tokens and original copy.
- Oxford's logo/coat of arms — replaced with an original DCC crest concept.
- Oxford's full mega-menu taxonomy — DCC's nav already reflects its own (smaller)
  course/admission/placement structure and didn't need restructuring.
