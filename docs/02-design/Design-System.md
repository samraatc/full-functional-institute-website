# Design System
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Design Philosophy

The DCC Infotech design system is built on three pillars:
1. **Neumorphism** — Soft UI surfaces that feel tactile and modern, with depth through shadow pairs
2. **Motion-first** — Every interaction and transition communicates state through purposeful animation
3. **Performance** — All visual choices respect low-bandwidth users in Bihar; no decorative bloat

---

## 2. Color Tokens

### 2.1 Primitive Colors
```css
:root {
  /* Brand */
  --color-primary-900: #0f2035;
  --color-primary-800: #1E3A5F;   /* Primary Navy */
  --color-primary-700: #234572;
  --color-primary-600: #2E86AB;   /* Accent Blue */
  --color-primary-400: #5aaec8;
  --color-primary-200: #a8d8ea;
  --color-primary-100: #d4ecf7;
  --color-primary-50:  #EBF4FA;   /* Light BG */

  /* Semantic */
  --color-success:  #27AE60;
  --color-warning:  #E67E22;
  --color-error:    #E74C3C;
  --color-info:     #2980B9;

  /* Neutrals */
  --color-text-primary:   #1A1A2E;
  --color-text-secondary: #6C757D;
  --color-text-muted:     #9CA3AF;
  --color-border:         #DDE3EA;
  --color-white:          #FFFFFF;

  /* Neumorphic Surface */
  --neu-bg:           #e8edf2;
  --neu-bg-dark:      #1e2530;
  --neu-shadow-light: #ffffff;
  --neu-shadow-dark:  #c5ccd5;
  --neu-shadow-dark-mode-light: #2d3748;
  --neu-shadow-dark-mode-dark:  #141921;
}
```

### 2.2 Semantic Aliases
```css
:root {
  --bg-page:       var(--color-white);
  --bg-section:    var(--color-primary-50);
  --bg-card:       var(--neu-bg);
  --bg-nav:        var(--color-primary-800);
  --text-default:  var(--color-text-primary);
  --text-muted:    var(--color-text-secondary);
  --border-default:var(--color-border);
  --accent:        var(--color-primary-600);
  --cta-primary:   var(--color-primary-800);
  --cta-hover:     var(--color-primary-700);
}
```

---

## 3. Neumorphism System

### 3.1 Core Shadow Tokens
```css
/* Raised (default card state) */
--neu-shadow-raised:
  8px 8px 16px var(--neu-shadow-dark),
  -8px -8px 16px var(--neu-shadow-light);

/* Pressed (active/focus state) */
--neu-shadow-pressed:
  inset 4px 4px 8px var(--neu-shadow-dark),
  inset -4px -4px 8px var(--neu-shadow-light);

/* Flat (subtle, for inputs) */
--neu-shadow-flat:
  4px 4px 8px var(--neu-shadow-dark),
  -4px -4px 8px var(--neu-shadow-light);

/* Hover transition */
--neu-shadow-hover:
  12px 12px 24px var(--neu-shadow-dark),
  -12px -12px 24px var(--neu-shadow-light);
```

### 3.2 Component Tokens
```css
/* Neumorphic Card */
.neu-card {
  background: var(--neu-bg);
  border-radius: 16px;
  box-shadow: var(--neu-shadow-raised);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}
.neu-card:hover {
  box-shadow: var(--neu-shadow-hover);
  transform: translateY(-2px);
}

/* Neumorphic Button */
.neu-btn {
  background: var(--neu-bg);
  border-radius: 12px;
  box-shadow: var(--neu-shadow-raised);
  border: none;
  transition: all 0.15s ease;
}
.neu-btn:active {
  box-shadow: var(--neu-shadow-pressed);
  transform: scale(0.98);
}

/* Neumorphic Input */
.neu-input {
  background: var(--neu-bg);
  border-radius: 10px;
  box-shadow: var(--neu-shadow-pressed);
  border: none;
  outline: none;
}
.neu-input:focus {
  box-shadow: var(--neu-shadow-pressed),
              0 0 0 3px rgba(46, 134, 171, 0.25);
}
```

### 3.3 Dark Mode Neumorphism
```css
[data-theme="dark"] {
  --neu-bg:           #1e2530;
  --neu-shadow-light: #2d3748;
  --neu-shadow-dark:  #141921;
  --bg-page:          #141921;
  --bg-section:       #1a2332;
  --text-default:     #e2e8f0;
}
```

---

## 4. Typography

### 4.1 Font Stack
```css
:root {
  --font-sans:  'Inter', 'Arial', -apple-system, sans-serif;
  --font-display: 'Poppins', 'Inter', sans-serif;
  --font-mono:  'JetBrains Mono', 'Courier New', monospace;
}
```

### 4.2 Type Scale
```css
:root {
  --text-xs:   0.75rem;   /* 12px — labels, badges */
  --text-sm:   0.875rem;  /* 14px — captions, meta */
  --text-base: 1rem;      /* 16px — body text */
  --text-lg:   1.125rem;  /* 18px — lead text */
  --text-xl:   1.25rem;   /* 20px — card headings */
  --text-2xl:  1.5rem;    /* 24px — section headings */
  --text-3xl:  1.875rem;  /* 30px — page titles */
  --text-4xl:  2.25rem;   /* 36px — hero subheading */
  --text-5xl:  3rem;      /* 48px — hero heading */
  --text-6xl:  3.75rem;   /* 60px — display */
}

/* Line heights */
--leading-tight:  1.25;
--leading-snug:   1.375;
--leading-normal: 1.5;
--leading-relaxed:1.625;

/* Font weights */
--font-normal:   400;
--font-medium:   500;
--font-semibold: 600;
--font-bold:     700;
--font-extrabold:800;
```

---

## 5. Spacing & Layout

```css
:root {
  /* Spacing scale (4px base) */
  --space-1:  0.25rem;   /* 4px */
  --space-2:  0.5rem;    /* 8px */
  --space-3:  0.75rem;   /* 12px */
  --space-4:  1rem;      /* 16px */
  --space-5:  1.25rem;   /* 20px */
  --space-6:  1.5rem;    /* 24px */
  --space-8:  2rem;      /* 32px */
  --space-10: 2.5rem;    /* 40px */
  --space-12: 3rem;      /* 48px */
  --space-16: 4rem;      /* 64px */
  --space-20: 5rem;      /* 80px */
  --space-24: 6rem;      /* 96px */

  /* Layout */
  --container-max: 1280px;
  --container-pad: 1.5rem;
  --section-pad-y: clamp(3rem, 6vw, 6rem);
  --card-pad:      1.5rem;

  /* Border radius */
  --radius-sm:  6px;
  --radius-md:  10px;
  --radius-lg:  16px;
  --radius-xl:  24px;
  --radius-full: 9999px;

  /* Z-index layers */
  --z-base:    0;
  --z-raised:  10;
  --z-dropdown:100;
  --z-sticky:  200;
  --z-overlay: 300;
  --z-modal:   400;
  --z-toast:   500;
  --z-tooltip: 600;
}
```

---

## 6. Animation Tokens

### 6.1 Duration & Easing
```css
:root {
  /* Durations */
  --duration-instant:  50ms;
  --duration-fast:    150ms;
  --duration-normal:  300ms;
  --duration-slow:    500ms;
  --duration-slower:  800ms;
  --duration-slowest: 1200ms;

  /* Easings */
  --ease-in:      cubic-bezier(0.4, 0, 1, 1);
  --ease-out:     cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out:  cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);  /* overshoot */
  --ease-bounce:  cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

### 6.2 Framer Motion Variants Library

#### Page Transition
```tsx
// variants/pageTransition.ts
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.25 } },
};

// Usage in AppRoutes.jsx
<AnimatePresence mode="wait">
  <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
    <Outlet />
  </motion.div>
</AnimatePresence>
```

#### Staggered List (Course Cards, Blog Cards)
```tsx
// variants/stagger.ts
export const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0, 0, 0.2, 1] } },
};

// Usage
<motion.ul variants={containerVariants} initial="hidden" animate="visible">
  {courses.map(course => (
    <motion.li key={course._id} variants={itemVariants}>
      <CourseCard course={course} />
    </motion.li>
  ))}
</motion.ul>
```

#### Shared Layout Transition (Card → Detail Page)
```tsx
// CourseCard.tsx
<motion.div layoutId={`course-card-${course._id}`} className="neu-card">
  <motion.h2 layoutId={`course-title-${course._id}`}>{course.title}</motion.h2>
</motion.div>

// CourseDetail.tsx
<motion.div layoutId={`course-card-${course._id}`} className="neu-card detail">
  <motion.h1 layoutId={`course-title-${course._id}`}>{course.title}</motion.h1>
</motion.div>
```

#### Gesture-Driven Interactions
```tsx
// Hover card lift
<motion.div
  whileHover={{ y: -6, scale: 1.02, boxShadow: 'var(--neu-shadow-hover)' }}
  whileTap={{ scale: 0.97, boxShadow: 'var(--neu-shadow-pressed)' }}
  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
>

// Draggable gallery image
<motion.img
  drag
  dragConstraints={galleryRef}
  whileDrag={{ scale: 1.1, cursor: 'grabbing', zIndex: 10 }}
  dragElastic={0.1}
/>
```

#### Modal / Dialog Transition
```tsx
// Backdrop
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  className="fixed inset-0 bg-black/50 backdrop-blur-sm"
/>
// Dialog content
<motion.div
  initial={{ opacity: 0, scale: 0.92, y: 20 }}
  animate={{ opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 350, damping: 28 } }}
  exit={{ opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } }}
/>
```

#### Sidebar Collapse
```tsx
export const sidebarVariants = {
  expanded: { width: 260, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  collapsed: { width: 64,  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
};
export const labelVariants = {
  expanded: { opacity: 1, x: 0,  transition: { delay: 0.1, duration: 0.2 } },
  collapsed:{ opacity: 0, x: -10, transition: { duration: 0.15 } },
};
```

---

## 7. Scroll Animation Systems

### 7.1 Intersection Observer (Native)
```tsx
// hooks/useInView.ts
export function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// Usage — lazy image load / section reveal
const { ref, inView } = useInView();
<motion.section ref={ref} initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUpVariants}>
```

### 7.2 GSAP ScrollTrigger — About / Timeline Section
```tsx
// components/about/TimelineSection.tsx
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  const items = gsap.utils.toArray('.timeline-item');
  items.forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: i % 2 === 0 ? -60 : 60 },
      {
        opacity: 1, x: 0, duration: 0.7,
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          end: 'bottom 60%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
  // Sticky pin — milestones section
  ScrollTrigger.create({
    trigger: '.milestones-section',
    start: 'top top',
    end: '+=400',
    pin: true,
    pinSpacing: true,
  });
  return () => ScrollTrigger.killAll();
}, []);
```

### 7.3 AOS (Animate on Scroll) — General Reveals
```tsx
// main.tsx
import AOS from 'aos';
import 'aos/dist/aos.css';
AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 80 });

// Usage in JSX
<div data-aos="fade-up" data-aos-delay="200">
  <ServiceCard />
</div>
<div data-aos="zoom-in" data-aos-delay="400">
  <StatCounter />
</div>
```

### 7.4 Parallax Hero
```tsx
// components/home/HeroSection.tsx
const [scrollY, setScrollY] = useState(0);
useEffect(() => {
  const handleScroll = () => setScrollY(window.scrollY);
  window.addEventListener('scroll', handleScroll, { passive: true });
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

<section className="hero relative overflow-hidden h-screen">
  {/* Background parallax layer (moves slower) */}
  <div style={{ transform: `translateY(${scrollY * 0.4}px)` }} className="absolute inset-0 hero-bg" />
  {/* Spline 3D (moves at medium speed) */}
  <div style={{ transform: `translateY(${scrollY * 0.2}px)` }} className="absolute right-0 w-1/2 h-full">
    <Spline scene="https://prod.spline.design/your-scene-url/scene.splinecode" />
  </div>
  {/* Content (moves fastest — natural scroll) */}
  <div className="relative z-10 hero-content" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
    ...
  </div>
</section>
```

### 7.5 Spline 3D Hero
```tsx
// Install: npm install @splinetool/react-spline @splinetool/runtime
import Spline from '@splinetool/react-spline';

// Lazy-load Spline to not block initial render
const SplineHero = lazy(() => import('@splinetool/react-spline'));

<Suspense fallback={<HeroSkeleton />}>
  <SplineHero
    scene="https://prod.spline.design/dcc-hero-scene/scene.splinecode"
    onLoad={() => setSplineLoaded(true)}
    style={{ width: '100%', height: '100%' }}
  />
</Suspense>
```

---

## 8. Layout Components Spec

### 8.1 Floating Sticky Header
```tsx
// components/layout/Header.tsx
const [scrolled, setScrolled] = useState(false);
useEffect(() => {
  window.addEventListener('scroll', () => setScrolled(window.scrollY > 80), { passive: true });
}, []);

<motion.header
  className={`fixed top-0 w-full z-[var(--z-sticky)] transition-all duration-300 ${
    scrolled ? 'bg-white/90 backdrop-blur-md shadow-md' : 'bg-transparent'
  }`}
  initial={{ y: -80 }}
  animate={{ y: 0 }}
  transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
>
```

### 8.2 Mega Menu
```tsx
// Multi-column dropdown for Courses
<AnimatePresence>
  {coursesOpen && (
    <motion.div
      className="mega-menu absolute top-full left-0 w-full bg-white shadow-2xl rounded-b-2xl"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
    >
      <div className="grid grid-cols-3 gap-8 p-8 max-w-5xl mx-auto">
        <MegaMenuColumn title="Computer Courses" items={computerCourses} />
        <MegaMenuColumn title="University Courses" items={universityCourses} />
        <MegaMenuColumn title="Quick Links" items={quickLinks} />
      </div>
    </motion.div>
  )}
</AnimatePresence>
```

### 8.3 Collapsible Admin Sidebar
```tsx
// admin/components/layout/Sidebar.tsx
const [isCollapsed, setIsCollapsed] = useLocalStorage('sidebar-collapsed', false);

<motion.aside
  variants={sidebarVariants}
  animate={isCollapsed ? 'collapsed' : 'expanded'}
  className="h-screen bg-[var(--color-primary-800)] flex flex-col overflow-hidden"
>
  {navItems.map(item => (
    <SidebarItem key={item.path} item={item} collapsed={isCollapsed} />
  ))}
</motion.aside>
```

---

## 9. UI Component Specs

### 9.1 Skeleton Loader
```tsx
// components/ui/Skeleton.tsx
export const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-gradient-to-r from-[#e8edf2] via-[#f0f4f8] to-[#e8edf2] bg-[length:400%_100%] ${className}`}
    style={{ animation: 'shimmer 1.4s ease infinite', backgroundSize: '400% 100%' }}
  />
);

// CSS
@keyframes shimmer {
  0%   { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

// CourseCardSkeleton
export const CourseCardSkeleton = () => (
  <div className="neu-card p-6 space-y-3">
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <Skeleton className="h-10 w-32 mt-4" />
  </div>
);
```

### 9.2 Toast Notifications
```tsx
// Using React Toastify
import { toast } from 'react-toastify';

// Success
toast.success('Admission submitted! Your reg number is DCC-2024-001.', {
  position: 'bottom-right',
  autoClose: 5000,
  className: 'neu-toast',
});

// CSS override
.neu-toast {
  background: var(--neu-bg) !important;
  box-shadow: var(--neu-shadow-raised) !important;
  border-radius: var(--radius-lg) !important;
  color: var(--text-default) !important;
}
```

### 9.3 Modal / Dialog
```tsx
// components/ui/Modal.tsx — uses Radix Dialog + Framer Motion
<Dialog.Root open={open} onOpenChange={setOpen}>
  <Dialog.Portal>
    <Dialog.Overlay asChild>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[var(--z-overlay)]" />
    </Dialog.Overlay>
    <Dialog.Content asChild>
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 340, damping: 28 } }}
        exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[var(--z-modal)] neu-card p-8 w-full max-w-lg"
      >
        {children}
      </motion.div>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
```

### 9.4 Popover / Tooltip
```tsx
// components/ui/Tooltip.tsx
import * as TooltipPrimitive from '@radix-ui/react-tooltip';

<TooltipPrimitive.Provider delayDuration={200}>
  <TooltipPrimitive.Root>
    <TooltipPrimitive.Trigger asChild>{trigger}</TooltipPrimitive.Trigger>
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        className="z-[var(--z-tooltip)] neu-card px-3 py-1.5 text-sm"
        sideOffset={6}
      >
        {content}
        <TooltipPrimitive.Arrow className="fill-[var(--neu-bg)]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  </TooltipPrimitive.Root>
</TooltipPrimitive.Provider>
```

### 9.5 Sticky Scroll Section
```tsx
// GSAP pin for storytelling (e.g. "Why DCC Infotech?" section)
useEffect(() => {
  ScrollTrigger.create({
    trigger: '#why-dcc',
    start: 'top top',
    end: '+=600',
    pin: true,
    pinSpacing: true,
    onUpdate: (self) => {
      setProgress(self.progress);   // drive animation via progress 0-1
    },
  });
}, []);
```

---

## 10. Responsive Breakpoints

```css
/* Tailwind custom breakpoints in tailwind.config.js */
screens: {
  'xs':  '375px',
  'sm':  '640px',
  'md':  '768px',
  'lg':  '1024px',
  'xl':  '1280px',
  '2xl': '1536px',
}
```

### Mobile-first Rules
- Mega menu collapses to hamburger drawer on `< lg`
- Collapsible sidebar is permanently icon-only on `< xl` in admin
- Course grid: 1 col (xs) → 2 col (sm) → 3 col (lg) → 4 col (xl)
- Spline 3D hero hidden on `< md`; replaced with static image
- Parallax effect disabled on mobile (performance)

---

## 11. Accessibility Standards

| Standard | Requirement |
|----------|-------------|
| WCAG 2.1 AA | Minimum contrast 4.5:1 for body text |
| Keyboard | All interactive elements focusable with visible focus ring |
| ARIA | Labels on all inputs, buttons, dialogs, navigation |
| Focus trap | Active inside modals and drawers |
| Reduced motion | `prefers-reduced-motion: reduce` disables animations |
| Alt text | Required on all `<img>` tags; enforced by ESLint jsx-a11y |

```css
/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 12. Tailwind Configuration

```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { 50:'#EBF4FA', 100:'#d4ecf7', 200:'#a8d8ea', 400:'#5aaec8', 600:'#2E86AB', 800:'#1E3A5F', 900:'#0f2035' },
        neu: { bg:'#e8edf2', light:'#ffffff', dark:'#c5ccd5' },
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        neu:         '8px 8px 16px #c5ccd5, -8px -8px 16px #ffffff',
        'neu-hover': '12px 12px 24px #c5ccd5, -12px -12px 24px #ffffff',
        'neu-pressed':'inset 4px 4px 8px #c5ccd5, inset -4px -4px 8px #ffffff',
      },
      borderRadius: {
        neu: '16px',
      },
      keyframes: {
        shimmer: { '0%':{'background-position':'100% 50%'}, '100%':{'background-position':'0% 50%'} },
        'fade-up': { '0%':{opacity:0,transform:'translateY(20px)'}, '100%':{opacity:1,transform:'translateY(0)'} },
      },
      animation: {
        shimmer: 'shimmer 1.4s ease infinite',
        'fade-up': 'fade-up 0.4s ease-out forwards',
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')],
};
```
