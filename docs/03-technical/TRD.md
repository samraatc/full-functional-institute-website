# Technical Requirements Document (TRD)
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Technology Stack

| Layer | Technology | Version | Justification |
|-------|-----------|---------|--------------|
| Frontend Runtime | React | 18.x | Concurrent rendering, Suspense, stable ecosystem |
| Build Tool | Vite | 5.x | 10x faster HMR vs CRA; native ESM; tree-shaking |
| Styling | Tailwind CSS | 3.x | Utility-first; consistent design tokens; tiny production CSS |
| Animation | Framer Motion | 11.x | Production-grade React animation; layoutId; gestures |
| Animation (scroll) | GSAP + ScrollTrigger | 3.x | ScrollTrigger pinning and timeline scrubbing |
| Animation (scroll) | AOS | 3.x | Simple class-based scroll reveals for non-critical elements |
| 3D Hero | Spline React | latest | No-code 3D scenes exported as React components |
| State | Redux Toolkit | 2.x | Predictable state; DevTools; RTK Query integration |
| Data Fetching | RTK Query | 2.x | Cache, invalidation, optimistic updates built in |
| Forms | React Hook Form | 7.x | Uncontrolled forms; minimal re-renders; Zod integration |
| Validation | Zod | 3.x | TypeScript-first schema; shared client/server |
| Routing | React Router | v6 | Nested layouts; lazy loading; data routers |
| HTTP Client | Axios | 1.x | Interceptors; request/response transform |
| Rich Text | React Quill | 2.x | WYSIWYG for blog/course content in admin |
| SEO | React Helmet Async | 2.x | Per-page title, meta, JSON-LD |
| Notifications | React Toastify | 10.x | Toast system with custom neumorphic styling |
| UI Primitives | Radix UI | latest | Accessible headless components (Dialog, Tooltip, Select) |
| Icons | Lucide React | latest | MIT license; tree-shakeable SVG icons |
| Charts | Recharts | 2.x | React-native charts for admin dashboard |
| Maps | @react-google-maps/api | 2.x | Google Maps embed for contact + franchise locator |
| Carousel | Swiper | 11.x | Touch-optimised hero slider and testimonials |
| Date | dayjs | 1.x | Lightweight Moment.js replacement |
| Backend Runtime | Node.js | 20 LTS | Long-term support; ESM native; crypto built-in |
| Web Framework | Express.js | 4.x | Minimal, well-understood, vast middleware ecosystem |
| ODM | Mongoose | 8.x | Schema validation; middleware hooks; TypeScript support |
| Auth | jsonwebtoken | 9.x | JWT signing and verification |
| Password | bcryptjs | 2.x | bcrypt in pure JS; no native dep needed |
| File Upload | Multer | 1.x | Memory storage → Cloudinary pipeline |
| Cloud Storage | Cloudinary SDK | latest | Auto-WebP, CDN delivery, transformations |
| Email | Nodemailer | 6.x | SMTP transport; works with SendGrid |
| QR Codes | qrcode | 1.x | Generates QR code PNG/SVG for certificates |
| PDF | pdfkit | 0.x | Print-ready certificate PDF generation |
| Security | Helmet | 7.x | 15+ HTTP security headers |
| Security | express-rate-limit | 7.x | Route-level rate limiting |
| Security | express-mongo-sanitize | 2.x | NoSQL injection prevention |
| Security | xss-clean | 0.x | XSS input sanitisation |
| Validation | Joi | 17.x | Server-side request body validation |
| Logging | Winston | 3.x | Structured JSON logging |
| HTTP Logger | Morgan | 1.x | Access log in dev; combined format in prod |
| Process Manager | PM2 | 5.x | Cluster mode, zero-downtime reload, log rotation |
| Database | MongoDB Atlas | M10 | Managed, replicated, backed-up |
| File Storage | Cloudinary | Free/Starter | CDN images; auto-format; unlimited bandwidth |
| Email Delivery | SendGrid | Free | 100 emails/day free tier |
| Hosting (FE) | Vercel | Pro | Global edge CDN; git-based deploys |
| Hosting (API) | DigitalOcean | Droplet 4GB | Ubuntu 22.04; SSH; Nginx + PM2 |
| Reverse Proxy | Nginx | 1.24 | SSL termination; gzip; rate limit zones |
| SSL | Let's Encrypt | - | Free; 90-day auto-renew via Certbot |
| CI/CD | GitHub Actions | - | Test → build → deploy pipeline |
| Monitoring | UptimeRobot | Free | 5-min uptime checks; SMS/email alerts |

---

## 2. Frontend Technical Requirements

### TR-FE-01: Routing
- All routes defined in `src/routes/AppRoutes.jsx`
- All page components lazy-loaded with `React.lazy()` and wrapped in `Suspense`
- `AnimatePresence` wraps route outlet for page transitions
- `ProtectedRoute` component guards student-facing routes (future)

### TR-FE-02: State Architecture
```
Redux Store
├── auth         slice    { user, accessToken, isAuthenticated }
├── ui           slice    { theme, sidebarCollapsed, toasts }
├── courseApi    RTK Query
├── admissionApi RTK Query
├── blogApi      RTK Query
├── contactApi   RTK Query
└── adminApi     RTK Query (admin panel only)
```

### TR-FE-03: API Communication
- Base URL from `import.meta.env.VITE_API_URL`
- All requests through RTK Query service slices
- Axios instance with response interceptor for 401 → token refresh → retry
- Access token attached via `prepareHeaders` in RTK Query baseQuery

### TR-FE-04: SEO Requirements
- `react-helmet-async` HelmetProvider wraps entire app
- Each page component renders a `<SEO>` component with title, description, OG, canonical
- JSON-LD scripts injected for: Home (EducationalOrganization), Courses (Course), Blog (BlogPosting)
- `robots.txt` blocks: /admin/*, /api/*
- `sitemap.xml` auto-generated from route list at build time

### TR-FE-05: Performance Targets
| Metric | Target |
|--------|--------|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| TTI (Time to Interactive) | < 3.5s |
| JS Bundle (initial) | < 150KB gzipped |
| Image format | WebP via Cloudinary auto-format |

### TR-FE-06: Error Handling
- `ErrorBoundary` component wraps each route for graceful fallback
- RTK Query `isError` states render inline error with retry button
- 404 page for unmatched routes
- Network error toast if API is unreachable

---

## 3. Backend Technical Requirements

### TR-BE-01: API Design Principles
- RESTful conventions: nouns in URLs, verbs via HTTP methods
- Standard response envelope for all endpoints:
```json
{
  "success": true,
  "message": "Resource fetched",
  "data": {},
  "pagination": { "page": 1, "limit": 10, "total": 45, "pages": 5 }
}
```
- Error response:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "email", "message": "Invalid email" }],
  "stack": "only in development"
}
```

### TR-BE-02: Middleware Stack Order
```
app.use(helmet())
app.use(cors(corsOptions))
app.use(express.json({ limit: '10mb' }))
app.use(mongoSanitize())
app.use(xss())
app.use(hpp())
app.use(morgan('combined'))
app.use('/api', globalRateLimit)
app.use('/api', router)
app.use(notFound)
app.use(errorHandler)
```

### TR-BE-03: Async Pattern
All controllers use the `asyncHandler` wrapper:
```js
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
```

### TR-BE-04: File Upload Pipeline
```
Client → Multer (memoryStorage) → buffer → Cloudinary.uploader.upload_stream()
→ { secure_url, public_id, width, height, format }
→ Save to MongoDB
```

### TR-BE-05: Environment Config
All config loaded from `process.env` via dotenv. No hard-coded values in source.
Config validation runs on startup — app refuses to start if required env vars missing:
```js
const required = ['MONGO_URI','JWT_ACCESS_SECRET','JWT_REFRESH_SECRET','CLOUDINARY_CLOUD_NAME'];
required.forEach(key => { if (!process.env[key]) throw new Error(`Missing env: ${key}`); });
```

---

## 4. Database Technical Requirements

### TR-DB-01: Connection
```js
// config/db.js
mongoose.connect(process.env.MONGO_URI, {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
});
```

### TR-DB-02: Schema Standards
- All schemas include `createdAt` and `updatedAt` via `{ timestamps: true }`
- `_id` is ObjectId (Mongoose default); no custom string IDs
- Soft delete via `isActive: Boolean` — never hard delete production records
- Virtual fields for computed properties (e.g., `course.feeDisplay`)

### TR-DB-03: Indexing Requirements
- All `slug` fields: unique sparse index
- All `regNo`, `certNo`, `centreCode` fields: unique index
- `isActive`, `isPublished`, `status` fields: index where filtered frequently
- Text index on `courses(title, modules)` and `blogs(title, content, tags)` for search
- TTL index on `refreshTokens` collection (if stored): 7 days

---

## 5. Security Technical Requirements

### TR-SEC-01: Authentication
- Access token: HS256 JWT, 15 min expiry, payload: `{ id, role, iat, exp }`
- Refresh token: HS256 JWT, 7 day expiry, stored in httpOnly Secure SameSite=Strict cookie
- Token verification: `auth.middleware.js` → `verifyToken(req)` → attach `req.user`
- Role check: `role.middleware.js` → `requireRole(...roles)` → 403 if insufficient

### TR-SEC-02: Password Policy
- Minimum 8 characters, must include uppercase, lowercase, digit
- Hashed with `bcrypt.hash(password, 12)` before storage
- `compareSync` used for login verification
- Password never returned in API response (Mongoose `select: false`)

### TR-SEC-03: CORS Configuration
```js
const corsOptions = {
  origin: process.env.CORS_ORIGINS.split(','),
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
  maxAge: 86400,
};
```

### TR-SEC-04: Input Validation
- All route inputs validated with Joi schema before controller runs
- Mongoose schema acts as second layer of type enforcement
- File uploads: MIME type check + extension allowlist + max size check

---

## 6. Testing Requirements

| Type | Tool | Coverage Target |
|------|------|----------------|
| Unit — utilities | Vitest | 90%+ |
| Unit — React components | React Testing Library + Vitest | 70%+ |
| Integration — API routes | Supertest + Vitest | All routes covered |
| E2E — critical paths | Playwright | 5 happy paths (admission, cert verify, contact, blog, admin login) |
| Accessibility | axe-core via Playwright | 0 critical violations |
| Performance | Lighthouse CI | PageSpeed ≥ 80 mobile |

---

## 7. Non-Functional Technical Requirements

| NFR | Requirement |
|-----|------------|
| NFR-01: Response Time | API p95 < 500ms under 100 concurrent users |
| NFR-02: Uptime | 99.5% monthly availability |
| NFR-03: Scalability | Horizontal scale via PM2 cluster; stateless API |
| NFR-04: Maintainability | ESLint + Prettier; consistent code style; JSDoc on utilities |
| NFR-05: Portability | Docker-ready (Dockerfile per service); environment-agnostic config |
| NFR-06: Recoverability | RTO < 4 hours; RPO < 24 hours (daily MongoDB backup) |
| NFR-07: Browser Support | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+, Android Chrome 90+ |
| NFR-08: Accessibility | WCAG 2.1 Level AA |
