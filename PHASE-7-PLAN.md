# Phase 7 Plan — Deployment & Go-Live

**Project:** DCC Infotech MERN Application
**Phase goal:** Take the tested application (Phase 6 complete) from staging to production, cut over DNS, verify everything works live, hand the system over to the client, and define the go-live gate.

---

## 1. Pre-Deployment Checklist (Exit gate from Phase 6)

Before starting Phase 7 work, confirm:

- [ ] All Phase 6 E2E (Playwright) suites pass on staging
- [ ] All server integration tests (`npm test` in `server/`) pass
- [ ] `npm run lint` passes with zero errors across `client/`, `admin/`, `server/`
- [ ] UAT-Checklist.md completed and signed off by client (≥ "Approved with minor issues")
- [ ] Zero HIGH/CRITICAL `npm audit` vulnerabilities
- [ ] Lighthouse mobile score ≥ 80 on Home page

---

## 2. Production Environment Setup

### 2.1 Servers & Hosting
| Component | Target | Notes |
|---|---|---|
| `client/` (public SPA) | Vercel | Connect GitHub repo, set build command `npm run build`, output `dist/` |
| `admin/` (admin SPA) | Vercel (separate project) | Subdomain `admin.dccinfotech.com`, restrict via env-based config |
| `server/` (API) | DigitalOcean Droplet (Ubuntu 22, Node 20 LTS) | Managed via PM2 + Nginx reverse proxy |
| Database | MongoDB Atlas (production cluster) | Separate from dev/staging cluster; enable daily backups |
| File storage | Cloudinary (production account/folder) | Separate folder namespace from staging |

### 2.2 Server Provisioning Steps
1. Provision DigitalOcean droplet (min 2GB RAM), Ubuntu 22.04, Node 20 LTS via `nvm`
2. Install PM2 globally: `npm install -g pm2`
3. Install & configure Nginx as a reverse proxy to the Node app (port 5000 → 443)
4. Install Certbot and issue Let's Encrypt SSL certificates for `api.dccinfotech.com`
5. Configure PM2 process file (`ecosystem.config.js`) with cluster mode, auto-restart, log rotation
6. Set up `ufw` firewall: allow 22 (SSH), 80, 443 only

### 2.3 Environment Variables (Production)
- [ ] Create production `.env` on the server (never committed) using `.env.example` as the template
- [ ] Rotate all secrets — do **not** reuse staging/dev values: `JWT_SECRET`, `JWT_REFRESH_SECRET`, `MONGO_URI`, `CLOUDINARY_*`, `SENDGRID_API_KEY`, `SMTP_*`
- [ ] Set `NODE_ENV=production`
- [ ] Set `CORS_ORIGIN` to the exact production origins (`https://www.dccinfotech.com`, `https://admin.dccinfotech.com`) — no wildcards
- [ ] Set `CLIENT_URL` / `ADMIN_URL` for email links and redirects
- [ ] Confirm rate-limit and cookie settings (`secure: true`, `sameSite: 'strict'`) are production-appropriate

### 2.4 Database
- [ ] Create production MongoDB Atlas cluster (separate project/tier from staging)
- [ ] Configure IP allowlist to the production server's static IP only
- [ ] Create a dedicated production DB user with least-privilege role
- [ ] Run `seed.js` **once** to create the initial superadmin account, then immediately change its password
- [ ] Enable Atlas automated daily backups + point-in-time recovery

---

## 3. CI/CD Pipeline (GitHub Actions)

- [ ] `develop` → triggers staging deploy (existing pipeline)
- [ ] `main` → triggers production deploy:
  - Run lint + test + build for `client/`, `admin/`, `server/`
  - On success: deploy `client/` and `admin/` to Vercel (production targets)
  - On success: SSH into the droplet, `git pull`, `npm ci --production`, `pm2 reload ecosystem.config.js`
- [ ] Add a manual approval gate (GitHub Environments → "production") requiring a reviewer to approve the deploy
- [ ] Configure deploy notifications (Slack/email) for success/failure

---

## 4. DNS Cutover Plan

> Goal: switch from any placeholder/staging domain to live production domains with minimal downtime.

| Step | Action | Owner | Rollback |
|---|---|---|---|
| 1 | Lower DNS TTL to 300s at least 24h before cutover | DevOps | n/a |
| 2 | Point `www.dccinfotech.com` → Vercel production deployment (CNAME/A per Vercel instructions) | DevOps | Revert CNAME to previous target |
| 3 | Point `admin.dccinfotech.com` → Vercel admin production deployment | DevOps | Revert CNAME |
| 4 | Point `api.dccinfotech.com` → DigitalOcean droplet IP (A record) | DevOps | Revert A record to previous IP |
| 5 | Verify SSL certificates issue/renew correctly for all three subdomains | DevOps | Re-run Certbot |
| 6 | Monitor DNS propagation (use `dig`/whatsmydns.net) | DevOps | n/a |
| 7 | Once propagated and verified, raise DNS TTL back to 3600s | DevOps | n/a |

**Cutover window:** Schedule during low-traffic hours (e.g., late night IST). Notify the client in advance.

---

## 5. Smoke Test Script (Post-Deploy Verification)

Run immediately after cutover — should take < 15 minutes. All must pass before declaring go-live successful.

1. [ ] `https://www.dccinfotech.com` loads over HTTPS with a valid certificate (padlock, no warnings)
2. [ ] `https://admin.dccinfotech.com` loads and the login page renders
3. [ ] `https://api.dccinfotech.com/api/health` (or equivalent) returns `200 OK`
4. [ ] Admin login succeeds with the production superadmin account
5. [ ] Create a test course in admin → confirm it appears on the public Courses page
6. [ ] Submit a test admission on the public site → confirm it appears in the admin Admissions list with a valid `regNo`
7. [ ] Verify the test certificate/registration number on the public Verify page
8. [ ] Submit the public Contact form → confirm email notification is received (SendGrid/Nodemailer)
9. [ ] Confirm Cloudinary image uploads work (e.g., upload a gallery image from admin)
10. [ ] Confirm GA4 analytics events are recorded (check Realtime report)
11. [ ] Check browser console on 3 key pages — zero errors
12. [ ] Run Lighthouse on the live Home page — confirm mobile performance ≥ 75

**Cleanup:** Remove/soft-delete all test data created during smoke testing (test course, test admission, test contact message).

---

## 6. Monitoring & Logging Setup

- [ ] Confirm Winston logger writes to persistent log files on the server (rotated via `pm2-logrotate` or `winston-daily-rotate-file`)
- [ ] Set up basic uptime monitoring (e.g., UptimeRobot or DigitalOcean Monitoring) for `www.`, `admin.`, and `api.` endpoints
- [ ] Configure alert notifications (email/Slack) for downtime and high error rates
- [ ] Verify `morgan` access logs are active and rotated
- [ ] Document log file locations and retention policy in `docs/07-monitoring/Logging.md`

---

## 7. Admin Training Checklist

Conduct a live walkthrough session with DCC Infotech staff covering:

- [ ] Logging in / logging out, and password reset process
- [ ] Navigating the dashboard and understanding the stats shown
- [ ] Adding, editing, and deactivating courses
- [ ] Reviewing admissions and updating their status (pending → enrolled/rejected/completed)
- [ ] Issuing/managing certificates and how students verify them publicly
- [ ] Writing and publishing a blog post (including image upload via the editor)
- [ ] Managing testimonials, gallery photos, careers postings, and placements
- [ ] Updating site settings (contact info, social links, announcement bar, SEO fields)
- [ ] Understanding user roles (superadmin/admin/editor/viewer) and who can do what
- [ ] Who to contact for technical issues post-launch (support escalation path)

Provide a short recorded walkthrough video and a written quick-reference guide as leave-behind material.

---

## 8. Handover Package

Deliverables to provide to the client at project close:

- [ ] Production access credentials (admin superadmin account — delivered securely, password to be changed by client on first login)
- [ ] `README.md` with setup, run, and deploy instructions for each app (`client/`, `admin/`, `server/`)
- [ ] `.env.example` files for each app documenting all required environment variables
- [ ] Full documentation set in `docs/` (PRD, Architecture, API, Database, Security, Deployment, Test Plan, Logging)
- [ ] Signed UAT-Checklist.md
- [ ] Admin training video + quick-reference guide
- [ ] Source code access (GitHub repo with appropriate permissions transferred/shared)
- [ ] List of third-party service accounts in use (MongoDB Atlas, Cloudinary, SendGrid, Vercel, DigitalOcean, GA4) and who owns billing for each
- [ ] Post-launch support terms (warranty period, response times, contact channel)

---

## 9. Go-Live Gate — Final Checklist

The site goes live **only when every item below is checked**:

- [ ] All Phase 6 tests passing (E2E, integration, accessibility, lint)
- [ ] UAT-Checklist.md signed off by the client
- [ ] Production environment fully provisioned and environment variables set/rotated
- [ ] CI/CD pipeline green for `main` branch with manual approval gate configured
- [ ] DNS cutover completed and propagated
- [ ] All 12 smoke test items passed
- [ ] Monitoring, logging, and uptime alerts active
- [ ] Admin training session completed
- [ ] Handover package delivered and acknowledged by the client
- [ ] Rollback plan documented and understood by the team (revert DNS records + redeploy previous build via PM2/Vercel)

**Sign-off required from:** Project Lead and Client Representative before the domain cutover is made permanent (TTL raised back to normal).

---

## 10. Rollback Plan

If a critical issue is discovered post-cutover:

1. Revert DNS records to the previous targets (staging or maintenance page)
2. Redeploy the last known-good build:
   - Vercel: promote the previous deployment via the dashboard/CLI
   - Server: `pm2 reload` with the previous Git commit (`git checkout <last-good-sha>`)
3. Restore the database from the most recent Atlas backup if data corruption occurred
4. Notify the client of the rollback and the estimated time to resolution
5. Conduct a post-incident review and document findings before attempting cutover again

---

## Definition of Done — Phase 7

Phase 7 is complete when the production site is live at `www.dccinfotech.com` / `admin.dccinfotech.com`, all smoke tests pass, the client has signed off via the UAT checklist, the admin team has been trained, and the full handover package has been delivered and acknowledged.
