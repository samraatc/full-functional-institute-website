# ─────────────────────────────────────────────────────────────────────────────
#  DCC INFOTECH — PHASE EXECUTION PLAN
#  Step-by-step instructions for every phase of the project.
# ─────────────────────────────────────────────────────────────────────────────

**Version:** 1.0 | **Date:** June 2026  
**Reference:** `INSTRUCTIONS.md` | `docs/09-project-management/Roadmap.md`

---

## HOW TO USE THIS DOCUMENT

1. Find your current phase section below
2. Read the **Phase Objective** and **Prerequisites** first
3. Complete every numbered step IN ORDER — do not skip steps
4. Run the **Exit Verification** checklist before declaring the phase done
5. Mark the phase complete in the Sprint Plan (`docs/09-project-management/Sprint-Plan.md`)

> ⚠️ **Never start Phase N+1 until Phase N Exit Verification passes.**

---

# ═══════════════════════════════════════════════════════════════
# PHASE 1 — FOUNDATION & SETUP (Weeks 1–2)
# ═══════════════════════════════════════════════════════════════

## Phase 1 Objective
Stand up the full monorepo, all three deployment environments, CI/CD pipelines, and the Tailwind neumorphism design system — so every subsequent phase has a clean, working foundation to build on.

## Phase 1 Prerequisites
- GitHub account with repository created (private)
- DigitalOcean account with billing set up
- MongoDB Atlas account created
- Cloudinary account created
- SendGrid account created
- Vercel account connected to GitHub
- Domain DNS access (registrar panel)
- Node.js 20 LTS installed locally (`node --version`)

---

### STEP 1 — Create Monorepo Structure

```bash
mkdir dcc-infotech-mern && cd dcc-infotech-mern
mkdir -p client admin server shared docs deployment

# client/ — React public site
cd client
npm create vite@latest . -- --template react
npm install

# admin/ — React admin panel
cd ../admin
npm create vite@latest . -- --template react
npm install

# server/ — Express API
cd ../server
npm init -y
npm install express mongoose jsonwebtoken bcryptjs multer \
  @cloudinary/cloudinary cloudinary nodemailer qrcode pdfkit \
  express-rate-limit helmet express-mongo-sanitize xss-clean hpp \
  cors morgan winston joi dotenv

npm install -D nodemon vitest supertest

# shared/ — pure utilities
cd ../shared
npm init -y
npm install zod

cd ..
git init
echo "node_modules\n.env\n.DS_Store\ndist\n.vercel" > .gitignore
git add . && git commit -m "chore: initial monorepo scaffold"
git remote add origin https://github.com/your-org/dcc-infotech-mern.git
git push -u origin main
```

---

### STEP 2 — ESLint & Prettier Configuration

```bash
# Root-level config (applies to all packages)
npm install -D eslint prettier eslint-plugin-react eslint-plugin-react-hooks \
  eslint-plugin-jsx-a11y eslint-config-prettier @vitejs/plugin-react

# Create root .eslintrc.js
cat > .eslintrc.js << 'EOF'
module.exports = {
  env: { browser: true, es2021: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/recommended',
    'prettier',
  ],
  plugins: ['react', 'react-hooks', 'jsx-a11y'],
  settings: { react: { version: 'detect' } },
  rules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-unused-vars': 'error',
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'jsx-a11y/alt-text': 'error',
  },
};
EOF

# Create .prettierrc
echo '{ "singleQuote": true, "semi": true, "tabWidth": 2, "trailingComma": "es5", "printWidth": 100 }' > .prettierrc

git add . && git commit -m "chore: add eslint and prettier config"
```

---

### STEP 3 — Tailwind CSS + Neumorphism Design System

```bash
cd client
npm install -D tailwindcss postcss autoprefixer
npm install @tailwindcss/typography @tailwindcss/forms
npx tailwindcss init -p

# Install animation + UI packages
npm install framer-motion gsap aos @splinetool/react-spline \
  @radix-ui/react-dialog @radix-ui/react-tooltip @radix-ui/react-popover \
  react-toastify swiper lucide-react react-helmet-async react-router-dom \
  axios @reduxjs/toolkit react-redux react-hook-form zod @hookform/resolvers \
  dayjs react-google-maps
```

```js
// client/tailwind.config.js — REPLACE the generated file entirely
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#EBF4FA', 100: '#d4ecf7', 200: '#a8d8ea',
          400: '#5aaec8', 600: '#2E86AB', 800: '#1E3A5F', 900: '#0f2035',
        },
        neu: { bg: '#e8edf2', light: '#ffffff', dark: '#c5ccd5' },
        success: '#27AE60', warning: '#E67E22', danger: '#E74C3C',
      },
      fontFamily: {
        sans:    ['Inter', 'Arial', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'neu':         '8px 8px 16px #c5ccd5, -8px -8px 16px #ffffff',
        'neu-hover':   '12px 12px 24px #c5ccd5, -12px -12px 24px #ffffff',
        'neu-pressed': 'inset 4px 4px 8px #c5ccd5, inset -4px -4px 8px #ffffff',
        'neu-sm':      '4px 4px 8px #c5ccd5, -4px -4px 8px #ffffff',
      },
      borderRadius: { neu: '16px', 'neu-sm': '10px', 'neu-btn': '12px' },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'count-up': {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer:   'shimmer 2s linear infinite',
        'count-up':'count-up 0.4s ease-out forwards',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};
```

```css
/* client/src/index.css — global styles */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --neu-bg: #e8edf2;
    --neu-shadow-light: #ffffff;
    --neu-shadow-dark: #c5ccd5;
    --z-sticky: 200;
    --z-overlay: 300;
    --z-modal: 400;
    --z-toast: 500;
    --z-tooltip: 600;
  }
  html { scroll-behavior: smooth; }
  body { font-family: 'Inter', Arial, sans-serif; background: var(--neu-bg); color: #1A1A2E; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
}

@layer components {
  .neu-card {
    @apply bg-neu-bg rounded-neu shadow-neu transition-shadow duration-300;
  }
  .neu-card:hover { @apply shadow-neu-hover; }
  .neu-btn {
    @apply bg-neu-bg rounded-neu-btn shadow-neu border-none
           transition-all duration-150 cursor-pointer;
  }
  .neu-btn:active { box-shadow: var(--neu-shadow-pressed) !important; }
  .neu-input {
    @apply bg-neu-bg rounded-neu-sm shadow-neu-pressed border-none
           outline-none px-4 py-3 w-full text-base;
  }
  .neu-input:focus {
    box-shadow: var(--neu-shadow-pressed), 0 0 0 3px rgba(46,134,171,0.25);
  }
  .section-pad { @apply py-12 md:py-16 lg:py-24; }
  .container-main { @apply max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8; }
}
```

```bash
git add . && git commit -m "chore: tailwind neumorphism design system configured"
```

---

### STEP 4 — Express Server Base

```bash
cd server
```

```js
// server/src/app.js
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import hpp from 'hpp';
import { errorHandler } from './middleware/error.middleware.js';
import { notFound } from './middleware/notFound.middleware.js';
import router from './routes/index.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGINS?.split(','), credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(mongoSanitize());
app.use(xss());
app.use(hpp());
app.use(morgan('dev'));

app.use('/api', router);
app.use(notFound);
app.use(errorHandler);

export default app;
```

```js
// server/server.js
import 'dotenv/config';
import app from './src/app.js';
import { connectDB } from './src/config/db.js';

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`API running on :${PORT}`));
});
```

```js
// server/src/config/db.js
import mongoose from 'mongoose';
import { logger } from '../utils/logger.js';

export const connectDB = async () => {
  const required = ['MONGO_URI','JWT_ACCESS_SECRET','JWT_REFRESH_SECRET'];
  required.forEach(k => { if (!process.env[k]) throw new Error(`Missing env: ${k}`); });
  await mongoose.connect(process.env.MONGO_URI, { maxPoolSize: 10 });
  logger.info('MongoDB connected');
};
```

```js
// server/src/routes/index.js
import { Router } from 'express';
const router = Router();

router.get('/health', (req, res) => {
  const db = require('mongoose').connection.readyState === 1 ? 'connected' : 'disconnected';
  res.json({ success: true, status: 'ok', db, uptime: Math.floor(process.uptime()),
             timestamp: new Date().toISOString() });
});

export default router;
```

```bash
# Create .env from template
cp .env.example .env
# Fill in .env with real values (see docs/05-devops/Infrastructure.md)

npm run dev  # should log: MongoDB connected | API running on :5000
curl http://localhost:5000/api/health  # should return { success: true, status: "ok" }
git add . && git commit -m "feat(server): express base with health endpoint"
```

---

### STEP 5 — Motion Variants Library

```ts
// client/src/utils/motionVariants.ts
// (Copy the full variants from INSTRUCTIONS.md Section 9.2)
// This file is the SINGLE SOURCE OF TRUTH for all Framer Motion variants.
// Every team member imports from here — no inline variant definitions.
```

---

### STEP 6 — Base UI Components

Create these files (minimum viable versions — expand in later phases):

```bash
mkdir -p client/src/components/ui
# Create: Button.jsx, Card.jsx, Input.jsx, Skeleton.jsx, Badge.jsx
# Each uses Tailwind neu-* classes from the design system
```

```jsx
// client/src/components/ui/Skeleton.jsx
export const Skeleton = ({ className = '' }) => (
  <div className={`
    animate-shimmer rounded-neu-sm
    bg-gradient-to-r from-neu-bg via-[#f0f4f8] to-neu-bg
    bg-[length:200%_100%] ${className}
  `} aria-hidden="true" />
);

export const CourseCardSkeleton = () => (
  <div className="neu-card p-6 space-y-3" aria-label="Loading...">
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <Skeleton className="h-10 w-32 mt-4" />
  </div>
);
```

```bash
git add . && git commit -m "feat(ui): base neumorphic components + skeleton"
```

---

### STEP 7 — CI/CD Pipelines

```bash
mkdir -p .github/workflows
```

Copy CI/CD YAML files from `docs/05-devops/Deployment.md` Section 2 to:
- `.github/workflows/deploy-server.yml`
- `.github/workflows/deploy-client.yml`

```bash
# Add GitHub Secrets (Settings → Secrets → Actions):
# VPS_HOST, SSH_PRIVATE_KEY, VITE_API_URL (for client build)
git add . && git commit -m "ci: github actions workflows for client + server"
git push origin main
# Watch GitHub Actions → should show green on both workflows
```

---

### STEP 8 — DigitalOcean VPS Setup

```bash
# Follow EXACTLY the steps in docs/05-devops/Infrastructure.md Section 2
# Key steps:
# 1. Create Droplet (Ubuntu 22.04, 4GB RAM)
# 2. Add non-root user 'deploy'
# 3. Install Node.js 20 LTS
# 4. Install PM2 globally
# 5. Install Nginx
# 6. Install Certbot
# 7. Configure UFW firewall (ports 22, 80, 443 only)
# 8. Clone repo to /var/www/dcc-infotech-mern
# 9. Set up Nginx config for api.dccinfotech.com
# 10. Run certbot for SSL
# 11. Start PM2 with ecosystem.config.js
```

---

### STEP 9 — Vercel Projects Setup

```bash
cd client && vercel --prod
# Project name: dcc-infotech-client
# Framework: Vite
# Root: client/
# Set env vars: VITE_API_URL=https://api.dccinfotech.com/api

cd ../admin && vercel --prod
# Project name: dcc-infotech-admin
# Same settings
```

Configure custom domains in Vercel dashboard:
- `dcc-infotech-client` → `www.dccinfotech.com`
- `dcc-infotech-admin` → `admin.dccinfotech.com`

---

### STEP 10 — UptimeRobot Setup

1. Create account at uptimerobot.com
2. Add 3 monitors (see `docs/07-monitoring/Monitoring.md` Section 2)
3. Set alert email to dev email
4. Verify: all 3 monitors show green within 5 minutes

---

## Phase 1 Exit Verification ✅

Run ALL of these before proceeding to Phase 2:

```bash
# API health check
curl https://api.dccinfotech.com/api/health
# Expected: { "success": true, "status": "ok", "db": "connected" }

# Public site
curl -I https://www.dccinfotech.com
# Expected: HTTP/2 200

# Admin site
curl -I https://admin.dccinfotech.com
# Expected: HTTP/2 200

# SSL check
echo | openssl s_client -connect api.dccinfotech.com:443 2>/dev/null | grep "Verify return code"
# Expected: Verify return code: 0 (ok)

# PM2
pm2 status
# Expected: dcc-api status: online, restart: 0

# GitHub Actions
# Both workflows show green checkmarks on main branch

# Tailwind + Neumorphism
# Open localhost:5173 — background should be #e8edf2 (not white)
# Verify neu-card class renders correct shadow

# UptimeRobot
# All 3 monitors green
```

**Phase 1 is DONE when all checks above pass.**

---

# ═══════════════════════════════════════════════════════════════
# PHASE 2 — BACKEND API (Weeks 3–5)
# ═══════════════════════════════════════════════════════════════

## Phase 2 Objective
Build the complete REST API: all 12 Mongoose models, JWT authentication, RBAC middleware, all 35+ endpoints, file upload pipeline, email service, and integration tests.

## Phase 2 Prerequisites
- Phase 1 Exit Verification passed ✅
- MongoDB Atlas cluster running and `.env` configured
- Cloudinary and SendGrid credentials in `.env`

---

### STEP 1 — Authentication System

**Build order:** User model → auth routes → auth controller → auth middleware

```js
// server/src/models/User.model.js
// Copy from docs/03-technical/Database.md Section 2.1
// Key rule: password field must have select: false

// server/src/controllers/auth.controller.js
// POST /api/auth/login:
//   1. Find user by email (explicitly select password: +password)
//   2. bcrypt.compare(password, user.password)
//   3. Sign access token (15min) + refresh token (7d)
//   4. Set refresh token as httpOnly Secure SameSite=Strict cookie
//   5. Return access token in response body

// server/src/middleware/auth.middleware.js
// verifyToken: extract Bearer token → jwt.verify() → attach req.user
// requireRole(...roles): check req.user.role is in roles array

// Test immediately:
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dccinfotech.com","password":"TempPass@123"}'
# Must return { success: true, data: { accessToken: "eyJ..." } }
# Must set cookie: refresh_token=eyJ...
```

---

### STEP 2 — All Mongoose Models

Build models ONE AT A TIME in this order. After each, test with a simple find():

```
Order:
1. User        (already done in Step 1)
2. Course      (most referenced — build next)
3. Admission   (references Course)
4. Certificate (references Admission + Course)
5. Blog
6. Contact
7. Franchise
8. Testimonial
9. Gallery
10. Placement
11. Career
12. Settings
```

Each model MUST have:
```js
// At the top of every model file
import mongoose from 'mongoose';
const { Schema } = mongoose;

// All schemas MUST include:
{ timestamps: true }

// All string fields MUST include:
trim: true

// All email fields MUST include:
lowercase: true, trim: true

// Soft delete MUST use isActive:
isActive: { type: Boolean, default: true }
```

Copy exact schema definitions from `docs/03-technical/Database.md`.

---

### STEP 3 — Joi Validation Schemas

For every model that accepts public POST data, create a Joi schema:

```js
// server/src/validators/admission.schema.js
import Joi from 'joi';

export const admissionSchema = Joi.object({
  studentName: Joi.string().trim().min(2).max(100).required(),
  fatherName:  Joi.string().trim().max(100),
  dob:         Joi.date().iso().max('now').required(),
  gender:      Joi.string().valid('male','female','other'),
  email:       Joi.string().email().required(),
  phone:       Joi.string().pattern(/^[6-9]\d{9}$/).required()
               .messages({ 'string.pattern.base': 'Enter a valid Indian mobile number' }),
  address:     Joi.string().trim().max(300).required(),
  district:    Joi.string().trim().max(100),
  courseId:    Joi.string().hex().length(24).required(),
});

// server/src/middleware/validate.middleware.js
export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    const errors = error.details.map(d => ({ field: d.path[0], message: d.message }));
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  req.body = value;  // Use sanitised + type-cast body
  next();
};
```

---

### STEP 4 — Cloudinary Upload Pipeline

```js
// server/src/services/upload.service.js
import { v2 as cloudinary } from 'cloudinary';
import { Readable } from 'stream';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadBuffer = (buffer, options = {}) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'dccinfotech', ...options, transformation: [{ quality: 'auto', fetch_format: 'auto' }] },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    Readable.from(buffer).pipe(stream);
  });

export const deleteFile = (publicId) => cloudinary.uploader.destroy(publicId);
```

```js
// server/src/middleware/upload.middleware.js
import multer from 'multer';
const ALLOWED_TYPES = ['image/jpeg','image/png','image/webp','application/pdf'];
const ALLOWED_EXT  = ['.jpg','.jpeg','.png','.webp','.pdf'];
const path = await import('path');

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_TYPES.includes(file.mimetype) || !ALLOWED_EXT.includes(ext)) {
      return cb(new Error('File type not allowed'), false);
    }
    cb(null, true);
  },
});
```

---

### STEP 5 — Build All API Endpoints

Build in this order (dependencies first):

```
1. Auth routes     POST /login, /refresh, /logout
2. Course routes   GET / GET :slug / POST / PUT / DELETE / PATCH :id/toggle
3. Admission routes POST / GET verify/:regNo / GET (admin) / PATCH :id/status
4. Certificate routes GET verify/:certNo / POST (admin) / PATCH :id/revoke
5. Blog routes     GET / GET :slug / POST / PUT / DELETE / PATCH :id/publish
6. Contact routes  POST / GET (admin) / PATCH :id/status
7. Gallery routes  GET / POST (multipart) / DELETE
8. Franchise routes POST apply / GET (admin) / PATCH :id/approve / GET centres / GET verify/:code
9. Placement routes GET students / POST resume
10. Testimonial routes GET / POST (admin) / PATCH :id
11. Career routes  GET / POST apply
12. Settings routes GET public / GET (admin) / PUT :key
```

For EACH endpoint, the implementation flow is:
```
Define route in routes/[resource].routes.js
  → Import + apply middleware: [rateLimit], [upload], validate(schema), [verifyToken], [requireRole]
  → Call controller function
  → Controller calls service
  → Service calls Mongoose
  → Return successResponse or throw AppError
```

Mount all routes in `server/src/routes/index.js`:
```js
import courseRoutes    from './course.routes.js';
import admissionRoutes from './admission.routes.js';
// ... all other routes

router.use('/courses',    courseRoutes);
router.use('/admissions', admissionRoutes);
// ... all others
```

---

### STEP 6 — Email Service

```js
// server/src/services/email.service.js
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

const sendEmail = async ({ to, subject, html }) => {
  await transporter.sendMail({
    from: `"DCC Infotech" <${process.env.ADMIN_EMAIL}>`,
    to, subject, html,
  });
};

export const sendAdmissionConfirmation = (student, regNo, courseName) =>
  sendEmail({
    to: student.email,
    subject: `Admission Received — ${regNo} | DCC Infotech`,
    html: `
      <h2>Dear ${student.studentName},</h2>
      <p>Your admission application has been received successfully.</p>
      <p><strong>Registration Number:</strong> ${regNo}</p>
      <p><strong>Course:</strong> ${courseName}</p>
      <p>Our team will contact you within 2 working days.</p>
      <p>You can verify your admission at: <a href="${process.env.CLIENT_URL}/admission/verify?regNo=${regNo}">
        Click here to verify
      </a></p>
      <p>— DCC Infotech, Jehanabad</p>
    `,
  });

export const sendEnquiryNotification = (contact) =>
  sendEmail({
    to: process.env.ADMIN_EMAIL,
    subject: `New Enquiry: ${contact.subject || 'General'} — ${contact.name}`,
    html: `
      <h3>New enquiry received</h3>
      <p><strong>Name:</strong> ${contact.name}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      <p><strong>Phone:</strong> ${contact.phone || 'Not provided'}</p>
      <p><strong>Message:</strong> ${contact.message}</p>
    `,
  });
```

---

### STEP 7 — Integration Tests

For every API module, create a test file:

```js
// server/src/__tests__/courses.test.js
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/dcc_test');
});
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

describe('Courses API', () => {
  it('GET /api/courses → 200 with array', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('GET /api/courses/invalid-slug → 404', async () => {
    const res = await request(app).get('/api/courses/nonexistent-course');
    expect(res.status).toBe(404);
  });

  it('POST /api/courses without token → 401', async () => {
    const res = await request(app).post('/api/courses').send({ title: 'Test' });
    expect(res.status).toBe(401);
  });
});
```

```bash
cd server && npm test
# ALL integration tests must pass before Phase 2 is complete
```

---

## Phase 2 Exit Verification ✅

```bash
# All 35 endpoints return correct responses
# Test each in Postman (import from docs/03-technical/API.md)

# Auth flow
curl -X POST http://localhost:5000/api/auth/login \
  -d '{"email":"admin@dccinfotech.com","password":"TempPass@123"}'
# → 200 with accessToken + cookie set

# Public course list
curl http://localhost:5000/api/courses
# → 200 with empty array (no courses yet — that's fine)

# Admin-only route without token
curl http://localhost:5000/api/admissions
# → 401

# Admission submit
curl -X POST http://localhost:5000/api/admissions \
  -H "Content-Type: application/json" \
  -d '{"studentName":"Test","email":"t@t.com","phone":"9876543210","courseId":"invalid"}'
# → 400 with validation errors

# File upload (must reach Cloudinary)
# Use Postman to POST an image to /api/gallery with admin token
# → 201 with Cloudinary URL in response

# Email test
# Submit a contact form → email arrives at admin@dccinfotech.com

# Tests all passing
npm test  # → all green
```

---

# ═══════════════════════════════════════════════════════════════
# PHASE 3 — FRONTEND PUBLIC SITE (Weeks 6–9)
# ═══════════════════════════════════════════════════════════════

## Phase 3 Objective
Build all 26 public-facing pages with mobile-first responsive design, Framer Motion animations, GSAP ScrollTrigger, AOS, Spline 3D hero, and full SEO configuration.

## Phase 3 Prerequisites
- Phase 2 Exit Verification passed ✅
- At least 3 course records seeded via admin or direct DB insert for UI testing
- Figma designs approved by client
- UI designer has delivered Spline scene URL (or fallback plan confirmed)

---

### STEP 1 — React App Shell

```jsx
// client/src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import App from './App.jsx';
import { store } from './app/store.js';
import './index.css';

AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 80 });

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <BrowserRouter>
          <App />
          <ToastContainer
            position="bottom-right"
            autoClose={4000}
            toastClassName="neu-toast"
            closeButton={false}
          />
        </BrowserRouter>
      </HelmetProvider>
    </Provider>
  </React.StrictMode>
);
```

```jsx
// client/src/App.jsx
import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { pageVariants } from './utils/motionVariants';
import { motion } from 'framer-motion';
import MainLayout from './components/layout/MainLayout.jsx';
import PageLoader from './components/common/PageLoader.jsx';

// Lazy-load ALL pages — no exceptions
const Home          = lazy(() => import('./pages/Home.jsx'));
const CourseList    = lazy(() => import('./pages/Courses/CourseList.jsx'));
const CourseDetail  = lazy(() => import('./pages/Courses/CourseDetail.jsx'));
const NewAdmission  = lazy(() => import('./pages/Admission/NewAdmission.jsx'));
const VerifyAdmission = lazy(() => import('./pages/Admission/VerifyAdmission.jsx'));
const CertVerify    = lazy(() => import('./pages/Certificate/CertVerify.jsx'));
const Contact       = lazy(() => import('./pages/Contact.jsx'));
const Blog          = lazy(() => import('./pages/Blog/BlogList.jsx'));
const BlogDetail    = lazy(() => import('./pages/Blog/BlogDetail.jsx'));
const NotFound      = lazy(() => import('./pages/NotFound.jsx'));
// ... all other pages

export default function App() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants}
        initial="initial" animate="animate" exit="exit">
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route element={<MainLayout />}>
              <Route path="/"                    element={<Home />} />
              <Route path="/courses"             element={<CourseList />} />
              <Route path="/courses/:slug"       element={<CourseDetail />} />
              <Route path="/admission"           element={<NewAdmission />} />
              <Route path="/admission/verify"    element={<VerifyAdmission />} />
              <Route path="/certificate/verify"  element={<CertVerify />} />
              <Route path="/contact"             element={<Contact />} />
              <Route path="/blog"                element={<Blog />} />
              <Route path="/blog/:slug"          element={<BlogDetail />} />
              {/* ... all other routes */}
              <Route path="*"                    element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
```

---

### STEP 2 — RTK Query API Slices

```js
// client/src/api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    credentials: 'include',
  }),
  tagTypes: ['Course','Blog','Testimonial','Gallery','Settings'],
  endpoints: () => ({}),
});

// client/src/api/courseApi.js
import { baseApi } from './baseApi';

export const courseApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCourses: build.query({
      query: (params) => ({ url: '/courses', params }),
      providesTags: ['Course'],
    }),
    getCourseBySlug: build.query({
      query: (slug) => `/courses/${slug}`,
      providesTags: (r, e, slug) => [{ type: 'Course', id: slug }],
    }),
  }),
});

export const { useGetCoursesQuery, useGetCourseBySlugQuery } = courseApi;
```

---

### STEP 3 — Sticky Floating Header

```jsx
// client/src/components/layout/Header.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MegaMenu } from './MegaMenu.jsx';
import { MobileDrawer } from './MobileDrawer.jsx';

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: [0,0,0.2,1] }}
        className={`
          fixed top-0 left-0 right-0 z-[200] transition-all duration-300 h-16 lg:h-[72px]
          ${scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-md'
            : 'bg-transparent'}
        `}
      >
        <div className="container-main h-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="DCC Infotech" className="h-10 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map(link =>
              link.hasMegaMenu ? (
                <button key={link.label}
                  onMouseEnter={() => setCoursesOpen(true)}
                  onMouseLeave={() => setCoursesOpen(false)}
                  aria-expanded={coursesOpen}
                  className="nav-link font-medium text-sm uppercase tracking-wide"
                >
                  {link.label}
                </button>
              ) : (
                <Link key={link.href} to={link.href}
                  className="nav-link font-medium text-sm uppercase tracking-wide">
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 neu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {coursesOpen && (
            <MegaMenu
              onMouseEnter={() => setCoursesOpen(true)}
              onMouseLeave={() => setCoursesOpen(false)}
            />
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Drawer */}
      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};
```

---

### STEP 4 — Home Page (most complex — build section by section)

Build each section as a separate component:

```
HeroSection     → Spline 3D + parallax + CTA buttons + AOS text
StatsCounter    → Intersection Observer trigger + count-up animation
FeaturedCourses → RTK Query + staggerChildren + CourseCard (whileHover)
Testimonials    → Swiper carousel + neumorphic cards
LatestBlogs     → RTK Query + AOS cards
CTABanner       → WhatsApp link + Admission link
```

```jsx
// client/src/components/home/HeroSection.jsx
import { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SplineHero = lazy(() => import('@splinetool/react-spline'));

export const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    // Only add parallax on desktop
    if (!isMobile) {
      const onScroll = () => setScrollY(window.scrollY);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
      };
    }
    return () => window.removeEventListener('resize', onResize);
  }, [isMobile]);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">

      {/* Parallax background layer */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-600"
        style={isMobile ? {} : { transform: `translateY(${scrollY * 0.4}px)` }}
      />

      {/* Spline 3D — desktop only */}
      {!isMobile && (
        <div
          className="absolute right-0 top-0 w-1/2 h-full hidden md:block"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        >
          <Suspense fallback={null}>
            <SplineHero
              scene={import.meta.env.VITE_SPLINE_SCENE_URL}
              style={{ width: '100%', height: '100%' }}
            />
          </Suspense>
        </div>
      )}

      {/* Content */}
      <div className="container-main relative z-10 py-24 lg:py-0 lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-white/80
                           text-sm font-medium mb-6 backdrop-blur-sm">
            Est. 2004 · ISO 9001:2008 Certified
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white
                         font-display leading-tight mb-6">
            Bihar's Premier<br />
            <span className="text-primary-200">Computer Institute</span>
          </h1>
          <p className="text-lg text-white/80 mb-8 max-w-lg leading-relaxed">
            25+ courses · 10,580 trained students · 3,259 placed.
            Start your career with DCC Infotech in Jehanabad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/admission"
              className="bg-white text-primary-800 font-bold px-8 py-4 rounded-neu-btn
                         text-center shadow-neu hover:shadow-neu-hover transition-all duration-200">
              Apply for Admission
            </Link>
            <Link to="/courses"
              className="border-2 border-white/50 text-white font-semibold px-8 py-4
                         rounded-neu-btn text-center hover:bg-white/10 transition-all duration-200">
              Browse Courses
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
```

---

### STEP 5 — Course Pages

```jsx
// client/src/pages/Courses/CourseList.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { containerVariants, itemVariants } from '../../utils/motionVariants';
import { useGetCoursesQuery } from '../../api/courseApi';
import { CourseCard } from '../../components/course/CourseCard';
import { CourseCardSkeleton } from '../../components/ui/Skeleton';
import { SEO } from '../../components/common/SEO';

const CATEGORIES = [
  { value: 'all', label: 'All Courses' },
  { value: 'computer', label: 'Computer' },
  { value: 'university', label: 'University' },
];

export default function CourseList() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { data, isLoading, isError } = useGetCoursesQuery({
    ...(activeCategory !== 'all' && { category: activeCategory }),
    isActive: true,
  });

  return (
    <>
      <SEO
        title="Computer Courses in Jehanabad | DCC Infotech"
        description="Browse 25+ computer and university courses with fees and duration."
      />
      <section className="section-pad">
        <div className="container-main">
          <h1 className="text-3xl md:text-4xl font-extrabold text-primary-800 mb-4">
            Our Courses
          </h1>

          {/* Category Filter Tabs */}
          <div className="flex gap-3 mb-10 flex-wrap" role="tablist">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat.value}
                role="tab"
                aria-selected={activeCategory === cat.value}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-200
                  ${activeCategory === cat.value
                    ? 'bg-primary-800 text-white shadow-neu'
                    : 'neu-btn text-primary-800 shadow-neu-sm'}`}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>

          {/* Course Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <CourseCardSkeleton key={i} />)}
            </div>
          ) : isError ? (
            <p className="text-danger text-center py-12">Failed to load courses. Please try again.</p>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {data?.data?.map((course) => (
                  <motion.div key={course._id} variants={itemVariants}>
                    <CourseCard course={course} />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </>
  );
}
```

---

### STEP 6 — Admission Multi-Step Form

Build as a single page with internal step state:
```
Step 1: Personal Info    (studentName, fatherName, dob, gender, email, phone, address, district)
Step 2: Course Selection (courseId — RTK Query dropdown)
Step 3: Documents        (photo upload, idProof upload)
Step 4: Review & Submit  (read-only summary of all fields)
```

Rules:
- React Hook Form manages ALL form state across steps (don't reset between steps)
- Zod validates each step's fields separately before proceeding
- Step indicator shows 4 circles connected by a line
- File previews shown after upload
- `isLoading` shows Skeleton on submit button + disables form

---

### STEP 7 — SEO Implementation

Every page MUST have:
```jsx
// client/src/components/common/SEO.jsx
import { Helmet } from 'react-helmet-async';

export const SEO = ({ title, description, canonical, ogImage, schema }) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    {canonical && <link rel="canonical" href={`https://www.dccinfotech.com${canonical}`} />}
    <meta property="og:title"       content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type"        content="website" />
    <meta property="og:image"       content={ogImage || 'https://www.dccinfotech.com/og-default.jpg'} />
    <meta name="twitter:card"       content="summary_large_image" />
    {schema && (
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    )}
  </Helmet>
);

// Usage on Course Detail page:
<SEO
  title={`${course.title} — DCC Infotech`}
  description={`${course.duration} course in ${course.title}. Fee: ₹${course.fees.lumpsum}. Enrol at DCC Infotech Jehanabad.`}
  canonical={`/courses/${course.slug}`}
  schema={{
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.title,
    "description": course.description,
    "provider": { "@type": "Organization", "name": "DCC Infotech" },
    "educationalCredentialAwarded": `Diploma in ${course.title}`,
    "timeRequired": `P${course.durationMonths}M`,
    "offers": { "@type": "Offer", "price": course.fees.lumpsum, "priceCurrency": "INR" },
  }}
/>
```

---

## Phase 3 Exit Verification ✅

```
Visual checks (open in browser):
□ Home page loads with Spline 3D (desktop) or gradient (mobile)
□ Stats counter animates into view on scroll
□ Courses grid shows staggered card entrance animation
□ Filter tabs switch categories with AnimatePresence fade
□ Course card → detail page uses layoutId shared transition (smooth)
□ Admission form has 4 steps with progress indicator
□ Certificate verify returns "Valid" for a seeded cert
□ Blog listing shows AOS scroll reveals
□ WhatsApp CTA button visible and fixed on all pages
□ Contact form submits and shows toast + sends email

Responsive checks (Chrome DevTools):
□ 375px — no horizontal scroll on ANY page
□ 375px — hamburger menu opens and closes correctly
□ 768px — 2-column course grid
□ 1280px — mega menu works on hover

Performance:
□ Lighthouse mobile score ≥ 75 on Home page
□ No console errors on any page
□ Network tab: no uncached API calls on page revisit (RTK Query caching)

Accessibility:
□ Tab through homepage — all interactive elements reachable
□ ESC closes mobile drawer
□ Images all have alt text
```

---

# ═══════════════════════════════════════════════════════════════
# PHASE 4 — ADMIN PANEL (Weeks 10–12)
# ═══════════════════════════════════════════════════════════════

## Phase 4 Objective
Build the complete admin panel with secure login, role-based navigation, collapsible sidebar, dashboard with analytics, and full CRUD for all 12 data collections.

## Phase 4 Prerequisites
- Phase 3 Exit Verification passed ✅
- At least 1 superadmin user in DB (`node server/scripts/seed.js`)
- admin.dccinfotech.com resolving correctly

---

### STEP 1 — Admin App Shell

```bash
cd admin
npm install antd @ant-design/icons recharts react-quill react-dropzone dayjs
npm install framer-motion react-router-dom @reduxjs/toolkit react-redux
npm install react-hook-form zod @hookform/resolvers axios react-toastify
```

Mirror the same Tailwind config from client/ — admin uses the same neumorphism tokens.

### STEP 2 — Collapsible Sidebar

```jsx
// admin/src/components/layout/Sidebar.jsx
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { sidebarVariants, sidebarLabelVariants } from '../../utils/motionVariants';
import { Tooltip } from '@radix-ui/react-tooltip';

export const Sidebar = ({ collapsed, onToggle }) => (
  <motion.aside
    variants={sidebarVariants}
    animate={collapsed ? 'collapsed' : 'expanded'}
    className="h-screen bg-primary-800 flex flex-col fixed left-0 top-0 z-[200] overflow-hidden"
  >
    {/* Logo */}
    <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
      <motion.span variants={sidebarLabelVariants}
        animate={collapsed ? 'collapsed' : 'expanded'}
        className="text-white font-bold text-lg whitespace-nowrap">
        DCC Admin
      </motion.span>
      <button onClick={onToggle} className="text-white/70 hover:text-white p-1"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </div>

    {/* Nav Items */}
    <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
      {navItems.map((item) => (
        <SidebarItem key={item.path} item={item} collapsed={collapsed} />
      ))}
    </nav>
  </motion.aside>
);

const SidebarItem = ({ item, collapsed }) => {
  const baseClass = 'flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 transition-colors duration-150';
  const activeClass = 'text-white bg-white/20 border-r-2 border-white';

  return (
    <Tooltip content={item.label} side="right" disabled={!collapsed}>
      <NavLink to={item.path}
        className={({ isActive }) => `${baseClass} ${isActive ? activeClass : ''}`}>
        <item.icon size={20} className="flex-shrink-0" />
        <motion.span
          variants={sidebarLabelVariants}
          animate={collapsed ? 'collapsed' : 'expanded'}
          className="text-sm font-medium whitespace-nowrap"
        >
          {item.label}
        </motion.span>
      </NavLink>
    </Tooltip>
  );
};
```

### STEP 3 — Dashboard with Recharts

```jsx
// admin/src/pages/Dashboard.jsx
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis,
         CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '../utils/motionVariants';

// Stats cards animate in with stagger
<motion.div variants={containerVariants} initial="hidden" animate="visible"
  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
  {statsCards.map((card) => (
    <motion.div key={card.label} variants={itemVariants} className="neu-card p-6">
      <p className="text-sm text-gray-500">{card.label}</p>
      <p className="text-3xl font-extrabold text-primary-800 mt-1">{card.value}</p>
      <p className={`text-xs mt-2 ${card.trend > 0 ? 'text-success' : 'text-danger'}`}>
        {card.trend > 0 ? '↑' : '↓'} {Math.abs(card.trend)}% vs last month
      </p>
    </motion.div>
  ))}
</motion.div>
```

### STEP 4 — Admin Tables Pattern

All admin list pages follow the same pattern:
```jsx
// Pattern for every admin CRUD table:
// 1. RTK Query: useGetXxxQuery({ page, limit, search, filters })
// 2. Show skeleton table rows while loading
// 3. Ant Design Table with custom neumorphic row styling
// 4. Search input (debounced 300ms)
// 5. Status filter dropdown
// 6. Row actions: Edit (opens AnimatePresence modal), Status toggle, View detail
// 7. Pagination: server-side, update query params on page change
// 8. Export CSV button (admin + superadmin only)
```

### STEP 5 — Blog Editor

```jsx
// admin/src/pages/Blog/BlogEditor.jsx
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

// Quill modules config
const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['blockquote', 'code-block'],
    ['link', 'image'],
    ['clean'],
  ],
};
```

---

## Phase 4 Exit Verification ✅

```
Admin functionality checks (login as admin):
□ Login with wrong password → error toast
□ Login with correct password → dashboard loads
□ Sidebar collapses to icon-only → labels fade out (motion)
□ Sidebar expands → labels fade in with delay
□ Dashboard stats load from API (not hardcoded)
□ Recharts line chart renders enrollment trend
□ Add new course → appears on public /courses (RTK Query invalidation)
□ Edit course → public site updates within 60 seconds
□ Submit admission from public site → appears in admin inbox immediately
□ Change admission status → student sees updated status on verify page
□ Issue certificate → cert verify page returns "Valid"
□ Upload gallery image → appears in public gallery
□ Write blog post + publish → appears on public /blog
□ Update announcement bar in settings → appears on public homepage
□ Editor role CANNOT access admissions (403 returned)
□ Viewer role CANNOT edit anything (buttons disabled + API returns 403)
```

---

# ═══════════════════════════════════════════════════════════════
# PHASE 5 — INTEGRATIONS (Weeks 13–14)
# ═══════════════════════════════════════════════════════════════

## Phase 5 Objective
Wire up all third-party integrations: QR codes, PDF certificates, Google Analytics 4 event tracking, newsletter form, and all remaining UX enhancements.

---

### STEP 1 — QR Code + PDF Certificate

```js
// server/src/services/certificate.service.js
import QRCode from 'qrcode';
import PDFDocument from 'pdfkit';
import { uploadBuffer } from './upload.service.js';

export const generateCertificateAssets = async (certData) => {
  const verifyUrl = `${process.env.CLIENT_URL}/certificate/verify?cert=${certData.certNo}`;

  // 1. Generate QR PNG buffer
  const qrBuffer = await QRCode.toBuffer(verifyUrl, {
    type: 'png', width: 200, margin: 2,
    color: { dark: '#1E3A5F', light: '#FFFFFF' },
  });

  // 2. Upload QR to Cloudinary
  const qrResult = await uploadBuffer(qrBuffer, {
    folder: 'dccinfotech/certificates/qr',
    public_id: `qr-${certData.certNo}`,
    format: 'png',
  });

  // 3. Generate PDF certificate
  const pdfBuffer = await generateCertPDF(certData, qrResult.secure_url);

  // 4. Upload PDF to Cloudinary
  const pdfResult = await uploadBuffer(pdfBuffer, {
    folder: 'dccinfotech/certificates/pdf',
    public_id: `cert-${certData.certNo}`,
    resource_type: 'raw',
    format: 'pdf',
  });

  return { qrCodeUrl: qrResult.secure_url, pdfUrl: pdfResult.secure_url };
};

const generateCertPDF = (certData, qrUrl) =>
  new Promise((resolve) => {
    const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 40 });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));

    // Certificate content
    doc.fontSize(28).font('Helvetica-Bold').text('DCC INFOTECH', { align: 'center' });
    doc.fontSize(14).font('Helvetica').text('CERTIFICATE OF COMPLETION', { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(16).text(`This is to certify that`, { align: 'center' });
    doc.fontSize(24).font('Helvetica-Bold').text(certData.studentName, { align: 'center' });
    doc.fontSize(16).font('Helvetica').text(`has successfully completed`, { align: 'center' });
    doc.fontSize(20).font('Helvetica-Bold').text(certData.courseName, { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).font('Helvetica')
       .text(`Certificate No: ${certData.certNo}`, { align: 'right' })
       .text(`Issue Date: ${new Date(certData.issueDate).toLocaleDateString('en-IN')}`, { align: 'right' });

    doc.end();
  });
```

---

### STEP 2 — Google Analytics 4

```js
// client/src/utils/analytics.js
import ReactGA from 'react-ga4';

const GA_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID;

export const initGA = () => {
  if (GA_ID) ReactGA.initialize(GA_ID);
};

export const trackPageView = (path) => {
  if (GA_ID) ReactGA.send({ hitType: 'pageview', page: path });
};

// Call trackPageView in App.jsx useEffect on location change
export const trackEvent = (category, action, label) => {
  if (GA_ID) ReactGA.event({ category, action, label });
};
```

```jsx
// Track these events explicitly:
trackEvent('Admission', 'form_start', 'step_1');        // Admission page mount
trackEvent('Admission', 'form_submitted', 'success');   // After POST success
trackEvent('Certificate', 'verify_attempt', 'search');  // Cert verify form submit
trackEvent('Enquiry', 'form_submitted', 'contact_page');// Contact form submit
trackEvent('CTA', 'whatsapp_click', 'floating_button'); // WhatsApp CTA click
trackEvent('Course', 'detail_viewed', course.slug);     // Course detail mount
trackEvent('Franchise', 'apply_start', 'form_open');    // Franchise form open
```

---

### STEP 3 — GSAP About Timeline (Sticky Scroll)

```jsx
// client/src/pages/About/AboutUs.jsx
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
  { year: '2004', title: 'Founded', desc: 'DCC Infotech established in Jehanabad' },
  { year: '2005', title: 'ISO Certified', desc: 'ISO 9001:2008 certification achieved' },
  { year: '2010', title: '1000 Students', desc: 'First major milestone reached' },
  { year: '2015', title: 'Franchise Network', desc: '10 centres across Bihar' },
  { year: '2024', title: 'Today', desc: '20 centres, 10,580 trained students' },
];

export const AboutTimeline = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    // Skip animation on mobile
    if (window.innerWidth < 768) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.timeline-item');

      // Sticky pin — hold section while items animate in
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: `+=${items.length * 200}`,
        pin: true,
        pinSpacing: true,
      });

      // Each item animates in sequentially
      items.forEach((item, i) => {
        gsap.fromTo(item,
          { opacity: 0, x: i % 2 === 0 ? -80 : 80 },
          {
            opacity: 1, x: 0, duration: 0.6,
            scrollTrigger: {
              trigger: containerRef.current,
              start: `top+=${i * 200} top`,
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="section-pad">
      <div className="container-main">
        <h2 className="text-3xl font-extrabold text-primary-800 text-center mb-16"
          data-aos="fade-up">Our Journey</h2>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-200" />
          {timelineEvents.map((event, i) => (
            <div key={event.year}
              className={`timeline-item flex items-center gap-8 mb-12
                ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className="flex-1 neu-card p-6">
                <span className="text-accent font-bold text-lg">{event.year}</span>
                <h3 className="text-xl font-semibold text-primary-800 mt-1">{event.title}</h3>
                <p className="text-gray-600 mt-2">{event.desc}</p>
              </div>
              <div className="w-4 h-4 rounded-full bg-primary-600 border-4 border-primary-200 z-10 flex-shrink-0" />
              <div className="flex-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
```

---

## Phase 5 Exit Verification ✅

```
□ Issue a certificate in admin → QR code generates and displays
□ Download certificate PDF → A4 landscape, all fields present
□ Scan QR code → redirects to correct verify URL with cert pre-filled
□ Submit contact form → GA4 event 'Enquiry form_submitted' fires (check GA4 DebugView)
□ Click WhatsApp button → GA4 event 'CTA whatsapp_click' fires
□ Visit /about → GSAP timeline sticky section pins and items animate on scroll
□ Visit any page → Google Analytics realtime shows the page view
□ Announcement bar shows when enabled in admin settings
□ sitemap.xml accessible at /sitemap.xml
□ robots.txt blocks /admin/* and /api/*
```

---

# ═══════════════════════════════════════════════════════════════
# PHASE 6 — TESTING & QA (Weeks 15–16)
# ═══════════════════════════════════════════════════════════════

## Phase 6 Objective
Achieve full test coverage targets, zero accessibility violations, Lighthouse score ≥ 80 mobile, and UAT sign-off from client admin staff.

---

### STEP 1 — Run Full Test Suite

```bash
# Server tests
cd server && npm test -- --coverage
# Target: all routes covered, coverage ≥ 80%

# Client tests
cd client && npm test -- --coverage
# Target: all UI components tested, coverage ≥ 70%

# E2E tests (against staging)
cd e2e && npx playwright test
# All 5 critical paths must pass
```

### STEP 2 — Accessibility Audit

```bash
# Run axe-core via Playwright on every page
npx playwright test --grep "a11y"
# Target: ZERO critical violations on ALL pages
```

Manual checks:
- Tab through every form — all inputs reachable
- All images have meaningful alt text
- All buttons have accessible labels
- Color contrast ratio ≥ 4.5:1 for body text (use browser DevTools)
- Modals trap focus while open
- Pressing ESC closes modals and mobile drawer

### STEP 3 — Lighthouse CI

```bash
npm install -g @lhci/cli
lhci autorun --config=lighthouserc.js
```

Target scores:
- Performance (mobile): ≥ 80
- Accessibility: ≥ 90
- Best Practices: ≥ 90
- SEO: ≥ 90

If performance is below 80:
1. Check bundle size: `npm run build && npx vite-bundle-analyzer dist/stats.html`
2. Ensure all images served as WebP via Cloudinary
3. Check for layout shift (CLS) — reserve space for images with width/height
4. Ensure Spline not loading on mobile

### STEP 4 — Security Audit

```bash
npm audit --audit-level=high  # Run in server/, client/, admin/
```

Run through the checklist in `docs/04-security/Security-Audit.md` — every item must be checked.

### STEP 5 — UAT with Client

- Book 2-hour session with admin staff
- Run through all 22 UAT test cases in `docs/06-testing/UAT.md`
- Log any defects found
- Fix all HIGH defects before sign-off
- Get written UAT sign-off from Director

---

## Phase 6 Exit Verification ✅

```bash
# All unit tests passing
npm test  # server + client — all green, no failures

# E2E tests passing
npx playwright test  # all 5 scenarios pass

# Lighthouse ≥ 80 mobile on Home
lhci autorun  # all assertions pass

# npm audit clean
npm audit --audit-level=high  # 0 vulnerabilities

# UAT signed off
# docs/06-testing/UAT.md — all checkboxes ticked + signatures
```

---

# ═══════════════════════════════════════════════════════════════
# PHASE 7 — DEPLOYMENT & GO-LIVE (Weeks 17–18)
# ═══════════════════════════════════════════════════════════════

## Phase 7 Objective
Deploy to production, perform DNS cutover, verify all systems, train admin staff, and hand over the project.

## Phase 7 Prerequisites
- Phase 6 Exit Verification passed ✅
- UAT sign-off received ✅
- All production environment variables ready
- DNS registrar login available

---

### STEP 1 — Production Environment Setup

```bash
# Set all production env vars on VPS
ssh deploy@api.dccinfotech.com
nano /var/www/dcc-infotech-mern/server/.env
# Fill ALL values (see docs/05-devops/Infrastructure.md)

# Set env vars in Vercel dashboard for client and admin projects
# VITE_API_URL, VITE_GOOGLE_MAPS_API_KEY, VITE_GA4_MEASUREMENT_ID, VITE_SPLINE_SCENE_URL
```

### STEP 2 — Final Production Deploy

```bash
# Deploy API
ssh deploy@api.dccinfotech.com
cd /var/www/dcc-infotech-mern
git pull origin main
cd server && npm ci --omit=dev
pm2 restart ecosystem.config.js --env production

# Deploy frontend and admin (triggered by git push to main → Vercel)
git push origin main
# Watch Vercel dashboard for successful deployments
```

### STEP 3 — Seed Production Database

```bash
# Only run ONCE on fresh production DB
ssh deploy@api.dccinfotech.com
cd /var/www/dcc-infotech-mern/server
node scripts/seed.js
# Creates: 1 superadmin user, default settings
# IMMEDIATELY change the default password!
```

### STEP 4 — DNS Cutover

```bash
# 48 hours before: lower TTL to 300 (5 minutes)
# Update at DNS registrar:
# A    @     → Vercel IP
# CNAME www  → cname.vercel-dns.com
# CNAME admin→ cname.vercel-dns.com
# A     api  → <DigitalOcean VPS IP>

# Verify propagation (wait up to 30 min)
dig www.dccinfotech.com
dig api.dccinfotech.com
nslookup admin.dccinfotech.com
```

### STEP 5 — Production Smoke Test

```bash
# Run through every check
curl https://api.dccinfotech.com/api/health
curl -I https://www.dccinfotech.com
curl -I https://admin.dccinfotech.com
curl https://api.dccinfotech.com/api/courses
# Open each in browser — verify loading correctly
# Test login to admin panel
# Test certificate verify with a real cert number
# Test admission form submission
# Check GA4 Realtime — page views appearing
# Check UptimeRobot — all 3 monitors green
```

### STEP 6 — Admin Staff Training

Deliver a recorded Loom video (30 minutes) covering:
1. Admin panel login and navigation (5 min)
2. Adding and editing courses (5 min)
3. Processing admission applications (5 min)
4. Issuing certificates + QR codes (5 min)
5. Managing enquiries (3 min)
6. Writing and publishing blog posts (5 min)
7. Updating site settings + announcement bar (2 min)

### STEP 7 — Handover Package

Deliver to client (via secure email or in-person):
- [ ] Private `.env` file (server)
- [ ] GitHub repository access
- [ ] Vercel project access
- [ ] MongoDB Atlas project access
- [ ] Cloudinary account access
- [ ] SendGrid account access
- [ ] DigitalOcean server access (SSH key)
- [ ] UptimeRobot account access
- [ ] Training video recording
- [ ] This PHASE-PLAN.md and INSTRUCTIONS.md
- [ ] All docs/ folder files

---

## Phase 7 Exit Verification ✅ (GO-LIVE CHECKLIST)

```
Infrastructure:
□ API health check returns 200 on production
□ All 3 subdomains serve HTTPS (no HTTP fallback)
□ SSL Labs score A or A+
□ PM2 shows all workers online, restart count: 0
□ MongoDB Atlas cluster healthy, backup confirmed today

Features:
□ Home page loads with full animation on desktop
□ Home page loads without Spline on mobile (< 768px)
□ Course listing and detail pages working
□ Admission form submits, regNo generated, email received
□ Certificate verification works with a real cert number
□ QR code on certificate resolves to correct URL
□ Admin login works, dashboard shows real data
□ Blog posts visible on public site
□ Gallery images loading from Cloudinary CDN
□ WhatsApp CTA button links to correct number
□ Contact form submissions appear in admin inbox
□ Google Analytics 4 showing real-time traffic

Security:
□ Security Audit checklist (docs/04-security/Security-Audit.md) — all items ✅
□ npm audit — zero HIGH or CRITICAL vulnerabilities
□ No .env file in git history
□ Admin panel not accessible via www subdomain

Monitoring:
□ UptimeRobot — all 3 monitors green
□ MongoDB Atlas — alerts configured
□ PM2 logs — no errors in last 30 minutes

Handover:
□ Admin staff can log in independently
□ Training video delivered
□ All credentials handed over securely
□ WordPress backup archived (not deleted — keep 30 days)
□ Go-live sign-off from Director ← FINAL GATE
```

**🚀 When all boxes are checked, the project is LIVE.**

---

## POST-LAUNCH (Week 19+)

### Week 1–4 Post-Launch — Hypercare
- Dev Lead on-call: WhatsApp + phone available during business hours
- P1 incidents: response within 30 minutes
- Daily log check: `pm2 logs dcc-api --lines 50`
- Weekly: UptimeRobot report review, MongoDB Atlas disk check

### Month 2+ — Normal Operations
- Monthly: `npm audit` security check
- Monthly: Review error.log for recurring patterns
- Quarterly: Review and update docs/ as features change
- As needed: Feature enhancements per Phase 8+ roadmap
