# System Architecture
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        INTERNET / CDN (Vercel Edge)                     │
└──────────────────┬──────────────────────────────────┬───────────────────┘
                   │                                  │
    ┌──────────────▼──────────────┐    ┌──────────────▼──────────────┐
    │  PUBLIC SITE                 │    │  ADMIN PANEL                 │
    │  www.dccinfotech.com         │    │  admin.dccinfotech.com       │
    │  React 18 + Vite SPA         │    │  React 18 + Vite SPA         │
    │  Framer Motion + GSAP        │    │  Ant Design + Recharts       │
    │  Tailwind CSS (Neumorphism)  │    │  Collapsible Sidebar         │
    │  Hosted: Vercel              │    │  Hosted: Vercel              │
    └──────────────┬──────────────┘    └──────────────┬──────────────┘
                   │ HTTPS REST/JSON                   │ HTTPS REST/JSON
                   │ (Authorization: Bearer <AT>)      │ (Authorization: Bearer <AT>)
                   │ (Cookie: refresh_token)           │ (Cookie: refresh_token)
                   └──────────────────┬────────────────┘
                                      │
                    ┌─────────────────▼──────────────────┐
                    │        NGINX REVERSE PROXY          │
                    │        api.dccinfotech.com          │
                    │  DigitalOcean Ubuntu 22.04 (4GB)   │
                    │  SSL: Let's Encrypt + Certbot       │
                    │  Rate limiting, gzip, headers       │
                    └─────────────────┬──────────────────┘
                                      │ localhost:5000
                    ┌─────────────────▼──────────────────┐
                    │     NODE.JS / EXPRESS API           │
                    │     PM2 Cluster (4 workers)         │
                    │                                     │
                    │  ┌──────────┐  ┌──────────────┐    │
                    │  │ Middleware│  │  Route Layer │    │
                    │  │ (Helmet  │  │  Controllers │    │
                    │  │  CORS    │  │  Services    │    │
                    │  │  JWT     │  │  Models      │    │
                    │  │  Joi)    │  │              │    │
                    │  └──────────┘  └──────────────┘    │
                    └──────┬────────────────┬────────────┘
                           │                │
              ┌────────────▼────┐  ┌────────▼──────────────────┐
              │  MONGODB ATLAS  │  │   EXTERNAL SERVICES        │
              │  M10 Cluster    │  │                            │
              │  3-node replica │  │  ┌─────────────────────┐  │
              │  Daily backup   │  │  │ Cloudinary (Images) │  │
              │  10GB storage   │  │  │ CDN + auto-WebP     │  │
              └─────────────────┘  │  └─────────────────────┘  │
                                   │  ┌─────────────────────┐  │
                                   │  │ SendGrid (Email)    │  │
                                   │  │ Transactional only  │  │
                                   │  └─────────────────────┘  │
                                   │  ┌─────────────────────┐  │
                                   │  │ Google Maps API     │  │
                                   │  │ Centre locator      │  │
                                   │  └─────────────────────┘  │
                                   └───────────────────────────┘
```

---

## 2. Frontend Architecture

### 2.1 Component Hierarchy

```
App.jsx
├── Router (BrowserRouter)
│   ├── AnimatePresence (page transitions)
│   │   ├── MainLayout
│   │   │   ├── Header (sticky, transparent → solid)
│   │   │   │   ├── Logo
│   │   │   │   ├── MegaMenu (Courses dropdown)
│   │   │   │   ├── PrimaryNav
│   │   │   │   └── MobileMenuTrigger
│   │   │   ├── MobileDrawer (AnimatePresence slide-in)
│   │   │   ├── <Outlet /> (lazy-loaded pages)
│   │   │   ├── Footer
│   │   │   ├── WhatsAppCTA (floating)
│   │   │   └── BackToTop (scroll-triggered)
│   │   └── AdminLayout (admin/ app)
│   │       ├── Sidebar (collapsible, motion.aside)
│   │       │   ├── SidebarLogo
│   │       │   ├── NavItems (staggered animation)
│   │       │   └── CollapseToggle
│   │       ├── Topbar
│   │       └── <Outlet /> (admin pages)
└── ToastContainer (bottom-right, neumorphic)
```

### 2.2 Data Flow

```
User Action
    │
    ▼
React Component (onClick / onSubmit)
    │
    ▼
RTK Query mutation / query
    │
    ▼
Axios → HTTPS request → Express API
    │
    ▼
Express Controller → Service → Mongoose → MongoDB
    │
    ▼
JSON Response → RTK Query cache update
    │
    ▼
React component re-renders with new data
    │
    ▼
Framer Motion animates the state change
```

---

## 3. Backend Architecture (Layered)

```
┌──────────────────────────────────────────┐
│              ROUTES LAYER                │
│  /api/courses  /api/admissions  etc.     │
│  HTTP method + path + middleware chain   │
└───────────────────┬──────────────────────┘
                    │ req, res, next
┌───────────────────▼──────────────────────┐
│           MIDDLEWARE LAYER               │
│  auth.middleware  →  validate.middleware │
│  role.middleware  →  upload.middleware   │
└───────────────────┬──────────────────────┘
                    │ validated req.body, req.user
┌───────────────────▼──────────────────────┐
│          CONTROLLER LAYER                │
│  Thin: receive → call service → respond  │
│  No business logic; no DB calls directly │
└───────────────────┬──────────────────────┘
                    │ plain objects / DTOs
┌───────────────────▼──────────────────────┐
│            SERVICE LAYER                 │
│  Business logic, transformations,        │
│  email triggers, QR generation, etc.     │
└───────────────────┬──────────────────────┘
                    │ Mongoose queries
┌───────────────────▼──────────────────────┐
│             MODEL LAYER                  │
│  Mongoose schemas, virtuals, statics     │
│  Pre/post hooks, validation              │
└───────────────────┬──────────────────────┘
                    │
              MongoDB Atlas
```

---

## 4. Database Architecture

### 4.1 Collections Overview

```
dccinfotech (database)
├── users           (admin accounts)
├── courses         (all course catalog)
├── admissions      (student admission records)
├── certificates    (issued certificates)
├── blogs           (blog posts)
├── contacts        (enquiry submissions)
├── franchises      (franchise applications & centres)
├── testimonials    (student testimonials)
├── gallery         (photo gallery items)
├── placements      (placed student records)
├── careers         (job openings + applications)
└── settings        (global site configuration)
```

### 4.2 Key Relationships

```
admissions.courseId  → courses._id
certificates.admissionId → admissions._id
certificates.courseId    → courses._id
```

---

## 5. Security Architecture

```
REQUEST FLOW:
Browser → Nginx (SSL/TLS) → Express
                               │
                          ┌────┴────────────────────────┐
                          │ 1. helmet()    HTTP headers  │
                          │ 2. cors()      Origin check  │
                          │ 3. rateLimit() Throttle      │
                          │ 4. mongoSanitize() NoSQLi    │
                          │ 5. xss()       XSS clean     │
                          │ 6. hpp()       Param pollute │
                          │ 7. auth()      JWT verify    │
                          │ 8. role()      RBAC guard    │
                          │ 9. validate()  Joi schema    │
                          └─────────────────────────────┘
                                         │
                                    Controller
```

---

## 6. File Storage Architecture

```
Admin uploads file
    │
    ▼
React Dropzone → FormData
    │
    ▼
POST /api/gallery (multipart/form-data)
    │
    ▼
Multer memoryStorage → req.file.buffer
    │
    ▼
Cloudinary.uploader.upload_stream({
  folder: 'dccinfotech/gallery',
  transformation: [{ quality: 'auto', fetch_format: 'auto' }]
})
    │
    ▼
Cloudinary returns:
  secure_url: "https://res.cloudinary.com/.../image.webp"
  public_id:  "dccinfotech/gallery/abc123"
    │
    ▼
Gallery.create({ imageUrl: secure_url, publicId: public_id })
    │
    ▼
CDN serves optimised WebP to all clients
```

---

## 7. Deployment Architecture

```
GitHub Repository (main branch)
    │
    ├── push to main
    │       │
    │   ┌───▼──────────────────────────┐
    │   │ GitHub Actions CI/CD          │
    │   │ 1. npm ci + npm test          │
    │   │ 2. On pass:                   │
    │   │    • client/ → Vercel deploy  │
    │   │    • admin/  → Vercel deploy  │
    │   │    • server/ → SSH to VPS     │
    │   └──────────────────────────────┘
    │
    ├── Vercel deploys (client + admin)
    │   → Edge CDN in 150+ regions
    │   → Preview URL for every PR
    │
    └── VPS deploy (server)
        → git pull origin main
        → npm ci --omit=dev
        → pm2 reload dcc-api --update-env
```

---

## 8. Monitoring Architecture

```
Production System
    │
    ├── UptimeRobot (every 5 min)
    │   → www.dccinfotech.com     → alert if down
    │   → admin.dccinfotech.com   → alert if down
    │   → api.dccinfotech.com/api/health → alert if down
    │
    ├── Winston Logger (on VPS)
    │   → /var/log/dcc-api/error.log   (level: error)
    │   → /var/log/dcc-api/combined.log (level: info+)
    │   → console (dev only)
    │
    ├── PM2 Monitoring
    │   → CPU / memory per worker
    │   → Restart count / uptime
    │   → pm2 logs dcc-api
    │
    └── MongoDB Atlas Monitoring
        → Query performance
        → Connection pool
        → Disk usage
        → Automated backup status
```
