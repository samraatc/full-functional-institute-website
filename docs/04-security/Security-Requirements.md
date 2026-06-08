# Security Requirements
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Security Objectives

1. Protect student personal data from unauthorised access and leakage
2. Prevent admin panel takeover through authentication controls
3. Eliminate OWASP Top 10 vulnerabilities at launch
4. Ensure data in transit is always encrypted (HTTPS)
5. Prevent abuse of public forms via rate limiting and validation

---

## 2. Authentication & Session Management

| Req ID | Requirement |
|--------|------------|
| SEC-AUTH-01 | Admin login uses email + password with bcrypt (cost 12) |
| SEC-AUTH-02 | Access token: JWT HS256, 15-minute expiry |
| SEC-AUTH-03 | Refresh token: JWT HS256, 7-day expiry, stored in httpOnly Secure SameSite=Strict cookie |
| SEC-AUTH-04 | Refresh token rotation: new RT issued on every refresh (old invalidated) |
| SEC-AUTH-05 | Failed login attempts rate-limited to 5 per 15 minutes per IP |
| SEC-AUTH-06 | Logout clears the refresh token cookie server-side |
| SEC-AUTH-07 | JWT secrets minimum 64 characters of cryptographic randomness |
| SEC-AUTH-08 | Passwords never returned in any API response (Mongoose `select: false`) |
| SEC-AUTH-09 | Password minimum: 8 chars, uppercase + lowercase + digit |

---

## 3. Authorisation & RBAC

| Req ID | Requirement |
|--------|------------|
| SEC-RBAC-01 | Four roles: superadmin, admin, editor, viewer |
| SEC-RBAC-02 | Role enforced at the route level via `requireRole()` middleware |
| SEC-RBAC-03 | Admin panel served on separate subdomain (admin.dccinfotech.com) |
| SEC-RBAC-04 | No admin routes accessible from public domain |
| SEC-RBAC-05 | User management accessible to superadmin only |
| SEC-RBAC-06 | Site settings accessible to superadmin only |
| SEC-RBAC-07 | Student personal data (admissions, contacts) accessible to admin+ roles only |

---

## 4. Input Validation & Sanitisation

| Req ID | Requirement |
|--------|------------|
| SEC-INP-01 | All POST/PUT request bodies validated with Joi schema before controller runs |
| SEC-INP-02 | `express-mongo-sanitize` strips `$` and `.` to prevent NoSQL injection |
| SEC-INP-03 | `xss-clean` sanitises all user-supplied strings |
| SEC-INP-04 | `hpp()` prevents HTTP parameter pollution |
| SEC-INP-05 | String fields: maxlength enforced at both Joi and Mongoose level |
| SEC-INP-06 | Phone numbers validated against Indian mobile regex: `/^[6-9]\d{9}$/` |
| SEC-INP-07 | Email validated with Joi `.email()` — no free-form email strings |
| SEC-INP-08 | All user input in HTML contexts escaped before rendering in React |

---

## 5. File Upload Security

| Req ID | Requirement |
|--------|------------|
| SEC-FILE-01 | Allowed types: image/jpeg, image/png, image/webp, application/pdf only |
| SEC-FILE-02 | File extension whitelist validated alongside MIME type |
| SEC-FILE-03 | Maximum file sizes enforced: images 2MB, documents 5MB |
| SEC-FILE-04 | Files stored on Cloudinary — never on the application server |
| SEC-FILE-05 | Cloudinary folder structure used (dccinfotech/gallery, /admissions, /certificates) |
| SEC-FILE-06 | Public IDs follow predictable pattern to prevent enumeration |
| SEC-FILE-07 | No executable files (.exe, .sh, .js, .php) accepted under any circumstance |

---

## 6. API Protection

| Req ID | Requirement |
|--------|------------|
| SEC-API-01 | Global rate limit: 100 requests per 15 minutes per IP |
| SEC-API-02 | Login route limit: 5 attempts per 15 minutes per IP |
| SEC-API-03 | Contact/resume submission: 3 per minute per IP |
| SEC-API-04 | All rate limits return 429 with Retry-After header |
| SEC-API-05 | API errors never expose stack traces in production |
| SEC-API-06 | Internal server errors logged with full stack; client receives generic message |
| SEC-API-07 | Express `X-Powered-By` header removed via Helmet |

---

## 7. HTTP Security Headers (Helmet)

```js
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc:  ["'self'", "https://cdn.spline.design"],
      styleSrc:   ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc:    ["'self'", "https://fonts.gstatic.com"],
      imgSrc:     ["'self'", "data:", "https://res.cloudinary.com"],
      connectSrc: ["'self'", "https://api.dccinfotech.com"],
      frameSrc:   ["'none'"],
      objectSrc:  ["'none'"],
    },
  },
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  crossOriginEmbedderPolicy: false,  // Required for Spline/Google Maps iframes
}));
```

---

## 8. CORS Configuration

```js
const corsOptions = {
  origin: (origin, callback) => {
    const allowed = process.env.CORS_ORIGINS.split(',');
    if (!origin || allowed.includes(origin)) callback(null, true);
    else callback(new Error('CORS policy violation'));
  },
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
  maxAge: 86400,
};
```

---

## 9. Infrastructure Security

| Req ID | Requirement |
|--------|------------|
| SEC-INFRA-01 | HTTPS enforced on all three subdomains (www, admin, api) |
| SEC-INFRA-02 | HTTP → HTTPS redirect in Nginx (301) |
| SEC-INFRA-03 | TLS 1.2 minimum; TLS 1.3 preferred; weak ciphers disabled |
| SEC-INFRA-04 | MongoDB Atlas: IP allowlist restricts to VPS static IP only |
| SEC-INFRA-05 | SSH key-based auth only; password SSH disabled on VPS |
| SEC-INFRA-06 | Firewall: only ports 80, 443, 22 open; all others blocked |
| SEC-INFRA-07 | Non-root user runs the Node.js process |
| SEC-INFRA-08 | `.env` file permissions: 600 (owner read/write only) |
| SEC-INFRA-09 | GitHub repository: branch protection on `main`; no secrets in code |
| SEC-INFRA-10 | Certbot cron renews SSL certificates automatically |

---

## 10. Data Privacy

| Req ID | Requirement |
|--------|------------|
| SEC-PRIV-01 | Student personal data (name, DOB, phone, address) never returned in public API responses |
| SEC-PRIV-02 | Certificate verification returns only name, course, date, validity — no contact info |
| SEC-PRIV-03 | Contact enquiry full details accessible to admin+ roles only |
| SEC-PRIV-04 | IP addresses logged for abuse prevention only; not displayed in UI |
| SEC-PRIV-05 | Privacy Policy and Terms of Service linked in footer |
| SEC-PRIV-06 | Data retention: enquiries kept 2 years; admissions permanent; access logs 90 days |
