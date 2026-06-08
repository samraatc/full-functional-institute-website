# Security Audit Checklist
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  
**Run Before:** Each production release  

---

## Audit Legend
- ✅ Pass  |  ❌ Fail  |  ⚠️ Warning  |  ➖ N/A

---

## 1. Authentication

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 1.1 | Passwords hashed with bcrypt cost ≥ 12 | ➖ | Verify in User.model.js |
| 1.2 | JWT access token expires in 15 minutes | ➖ | Check JWT_ACCESS_EXPIRES env var |
| 1.3 | Refresh token in httpOnly cookie | ➖ | Inspect response headers on /auth/login |
| 1.4 | Refresh token is Secure + SameSite=Strict | ➖ | Browser DevTools → Application → Cookies |
| 1.5 | Login rate limited to 5/15min per IP | ➖ | Test with rate-limit-tester or manual 6th request |
| 1.6 | Logout clears cookie server-side | ➖ | POST /auth/logout → cookie absent |
| 1.7 | Password not in any API response | ➖ | GET /api/users/:id — no password field |
| 1.8 | JWT secrets ≥ 64 chars random hex | ➖ | Check server .env |

---

## 2. Authorisation

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 2.1 | GET /api/admissions returns 401 without token | ➖ | |
| 2.2 | GET /api/admissions returns 403 for editor role | ➖ | |
| 2.3 | DELETE /api/users returns 403 for admin role | ➖ | Superadmin only |
| 2.4 | PUT /api/settings returns 403 for admin role | ➖ | Superadmin only |
| 2.5 | Admin panel domain unreachable via www subdomain | ➖ | CORS blocks cross-origin |

---

## 3. Input Validation

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 3.1 | POST /api/admissions with `{"phone": {"$gt":""}}` returns 400 | ➖ | NoSQL injection attempt |
| 3.2 | POST /api/contacts with `<script>alert(1)</script>` in message returns sanitised string | ➖ | XSS attempt |
| 3.3 | POST /api/admissions without required email returns 400 with field error | ➖ | Joi validation |
| 3.4 | Phone number "abc" rejected with 400 | ➖ | Regex validation |
| 3.5 | POST with extra fields (not in Joi schema) are stripped | ➖ | Mass assignment check |

---

## 4. File Uploads

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 4.1 | Upload .exe file returns 415 | ➖ | MIME type check |
| 4.2 | Upload .php file returns 415 | ➖ | Extension check |
| 4.3 | Upload 10MB image returns 413 | ➖ | Size check |
| 4.4 | Valid JPEG uploads successfully to Cloudinary | ➖ | |
| 4.5 | No uploaded files stored on VPS | ➖ | Check /tmp after upload |

---

## 5. HTTP Headers

Run: `curl -I https://api.dccinfotech.com/api/health`

| # | Header | Expected | Status |
|---|--------|---------|--------|
| 5.1 | Strict-Transport-Security | max-age=31536000; includeSubDomains | ➖ |
| 5.2 | X-Content-Type-Options | nosniff | ➖ |
| 5.3 | X-Frame-Options | DENY | ➖ |
| 5.4 | Content-Security-Policy | present | ➖ |
| 5.5 | Referrer-Policy | strict-origin-when-cross-origin | ➖ |
| 5.6 | X-Powered-By | absent | ➖ |
| 5.7 | Server | absent or "nginx" only | ➖ |

---

## 6. TLS / HTTPS

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 6.1 | HTTP redirects to HTTPS (301) | ➖ | `curl -I http://www.dccinfotech.com` |
| 6.2 | TLS 1.0 / 1.1 disabled | ➖ | testssl.sh or SSL Labs |
| 6.3 | SSL Labs rating A or A+ | ➖ | ssllabs.com/ssltest |
| 6.4 | Certificate expires > 30 days | ➖ | `echo | openssl s_client -connect api.dccinfotech.com:443` |

---

## 7. Rate Limiting

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 7.1 | 6th login attempt returns 429 | ➖ | |
| 7.2 | 4th contact submit in 1 min returns 429 | ➖ | |
| 7.3 | 101st general API request in 15 min returns 429 | ➖ | |
| 7.4 | 429 response includes Retry-After header | ➖ | |

---

## 8. Sensitive Data Exposure

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 8.1 | GET /api/certificates/verify/:certNo does NOT return student phone/email | ➖ | |
| 8.2 | GET /api/admissions/verify/:regNo does NOT return documents/address | ➖ | |
| 8.3 | GET /api/placement/students does NOT return email/phone | ➖ | |
| 8.4 | 500 error response does NOT contain stack trace in production | ➖ | |
| 8.5 | MongoDB URI not in any browser-accessible resource | ➖ | Check Vite build output |

---

## 9. Infrastructure

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 9.1 | SSH password authentication disabled | ➖ | `cat /etc/ssh/sshd_config` → PasswordAuthentication no |
| 9.2 | Node.js runs as non-root user | ➖ | `ps aux | grep node` |
| 9.3 | MongoDB Atlas IP allowlist: only VPS IP | ➖ | Atlas dashboard |
| 9.4 | .env file permissions 600 | ➖ | `ls -la server/.env` |
| 9.5 | UFW firewall: only 22, 80, 443 open | ➖ | `sudo ufw status` |
| 9.6 | No .env file in git history | ➖ | `git log --all -- '**/.env'` |

---

## 10. Dependency Audit

```bash
cd server && npm audit --audit-level=high
cd client && npm audit --audit-level=high
cd admin  && npm audit --audit-level=high
```

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 10.1 | Zero HIGH or CRITICAL npm vulnerabilities | ➖ | Run above command |
| 10.2 | All packages on latest patch version | ➖ | `npm outdated` |
| 10.3 | No packages with known abandoned maintainers | ➖ | Manual review of key deps |

---

## Audit Sign-off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Lead Developer | | | |
| QA Engineer | | | |
| Client Representative | | | |
