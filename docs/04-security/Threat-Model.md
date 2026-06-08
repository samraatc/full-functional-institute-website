# Threat Model
**Project:** DCC Infotech — MERN Stack Rebuild  
**Framework:** STRIDE  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Assets to Protect

| Asset | Sensitivity | Description |
|-------|------------|-------------|
| Admin credentials | CRITICAL | Email + hashed password in MongoDB |
| JWT secrets | CRITICAL | Access and refresh token signing keys |
| Student PII | HIGH | Name, DOB, phone, email, address in admissions |
| Certificate records | HIGH | Authenticity of issued certificates |
| MongoDB Atlas credentials | HIGH | URI with username/password |
| Cloudinary API keys | MEDIUM | Cloud storage access |
| SendGrid API key | MEDIUM | Email sending capability |
| Admin panel | HIGH | Content management, certificate issuance |
| Contact enquiries | MEDIUM | Prospective student data |
| Application source code | MEDIUM | Business logic and credentials if exposed |

---

## 2. STRIDE Threat Analysis

### S — Spoofing (Identity Threats)

| Threat | Attack Vector | Mitigation |
|--------|-------------|-----------|
| Admin account takeover | Brute force password | Rate limit 5 attempts/15min; bcrypt cost 12 |
| JWT token forgery | Weak JWT secret | 64-char random secrets; HS256 |
| Session hijacking | XSS stealing localStorage token | Access token in memory only; RT in httpOnly cookie |
| Replay attack | Stolen access token reuse | Short 15-min expiry; token rotation |
| CSRF on cookie-based auth | Forged cross-site request | SameSite=Strict cookie; CORS allowlist |

### T — Tampering (Data Integrity)

| Threat | Attack Vector | Mitigation |
|--------|-------------|-----------|
| NoSQL injection | `{$gt:""}` in request body | express-mongo-sanitize |
| XSS injection | Malicious HTML in blog content | xss-clean; React auto-escaping |
| Certificate fraud | Forging cert numbers | Unique index on certNo; server-side generation only |
| Database record tampering | Compromised admin account | Audit logs; RBAC; no direct DB access |
| File upload exploit | Malicious file upload | MIME + extension allowlist; Cloudinary sandboxed |

### R — Repudiation (Non-Repudiation)

| Threat | Attack Vector | Mitigation |
|--------|-------------|-----------|
| Admin denies issuing a certificate | No audit trail | `issuedBy` field on certificate; Winston logs |
| Disputed admission changes | No history | `updatedAt` + `status` history; admin `remarksBy` |

### I — Information Disclosure (Data Leakage)

| Threat | Attack Vector | Mitigation |
|--------|-------------|-----------|
| Student PII in public API | Unprotected endpoint | All admission endpoints require admin role |
| Stack trace exposure | Unhandled error in prod | asyncHandler; prod error middleware hides stack |
| MongoDB URI in git | Accidental commit | `.gitignore` on `.env`; `.env.example` committed instead |
| Cloudinary keys exposed | Client-side code | Keys only in server `.env`; never in React bundle |
| Enumeration of student records | Sequential regNo | RegNos not exposed in public APIs; cert verify only |

### D — Denial of Service

| Threat | Attack Vector | Mitigation |
|--------|-------------|-----------|
| API flooding | Automated requests | Rate limiting (100/15min global; 5/15min login) |
| Large file upload | 500MB file upload | Multer limit 5MB; Nginx `client_max_body_size 10m` |
| MongoDB resource exhaustion | Complex queries | Index-covered queries; query timeout 45s |
| Regex DoS (ReDoS) | Malicious regex input | Joi validation with `.pattern()` limits |
| Slow loris attack | Partial HTTP requests | Nginx `client_header_timeout 10s` |

### E — Elevation of Privilege

| Threat | Attack Vector | Mitigation |
|--------|-------------|-----------|
| Editor role accessing admissions | JWT with editor role | `requireRole('admin','superadmin')` on protected routes |
| Horizontal privilege escalation | User A accessing User B data | Data filtered by `req.user.id` where applicable |
| Admin → superadmin escalation | Modifying JWT payload | Tokens signed with secret; payload verified server-side |
| Mass assignment | Extra fields in request body | Joi schema whitelist; no `{ ...req.body }` patterns |

---

## 3. Trust Boundaries

```
[ Public Internet ]
      │
      ├─ www.dccinfotech.com  ─ trusted for public page views
      ├─ admin.dccinfotech.com ─ trusted only for authenticated admin users
      │
      ▼ HTTPS
[ Nginx Reverse Proxy ]  ← trust boundary: SSL termination, rate limits
      │
      ▼ localhost:5000
[ Node.js API ]          ← trust boundary: JWT verification, role check
      │
      ▼ TLS
[ MongoDB Atlas ]        ← trust boundary: IP allowlist, auth required
```

---

## 4. Risk Matrix

| Threat | Likelihood | Impact | Risk | Status |
|--------|-----------|--------|------|--------|
| Admin brute force | HIGH | CRITICAL | HIGH | Mitigated (rate limit + bcrypt) |
| XSS via blog content | MEDIUM | HIGH | HIGH | Mitigated (xss-clean + React) |
| NoSQL injection | MEDIUM | HIGH | HIGH | Mitigated (mongo-sanitize) |
| JWT secret weak | LOW | CRITICAL | MEDIUM | Mitigated (64-char secret) |
| File upload exploit | LOW | HIGH | MEDIUM | Mitigated (MIME + extension check) |
| CSRF via cookie | LOW | HIGH | MEDIUM | Mitigated (SameSite=Strict) |
| MongoDB URI leak | LOW | CRITICAL | MEDIUM | Mitigated (.gitignore + secrets) |
| DDoS | LOW | MEDIUM | LOW | Partially (rate limit; no CDN WAF) |
| Physical VPS access | VERY LOW | CRITICAL | LOW | DigitalOcean physical security |

---

## 5. Security Review Schedule

| Review | Frequency | Responsible |
|--------|-----------|------------|
| Dependency audit (`npm audit`) | Monthly | Dev Lead |
| OWASP Top 10 self-assessment | Quarterly | Dev Lead |
| Penetration test (DAST) | Before major release | External or OWASP ZAP |
| Access log review | Monthly | Dev Lead |
| Admin account review | Quarterly | superadmin |
| SSL certificate validity | Monthly (auto-renew) | Certbot cron |
