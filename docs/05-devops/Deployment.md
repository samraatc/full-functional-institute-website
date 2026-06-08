# Deployment Guide
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. CI/CD Pipeline Overview

```
Developer pushes to GitHub main branch
          │
          ▼
GitHub Actions triggered
          │
     ┌────┴────────────────────────────┐
     │                                 │
     ▼                                 ▼
client/ or admin/ changed        server/ changed
     │                                 │
     ▼                                 ▼
Vercel auto-deploys             Run: npm ci + npm test
(webhook from GitHub)                  │
                                  Tests pass?
                                  YES → SSH to VPS
                                  NO  → Fail; notify Slack
                                       │
                                       ▼
                                 git pull + npm ci + pm2 reload
```

---

## 2. GitHub Actions Workflows

### 2.1 API Server Deploy
```yaml
# .github/workflows/deploy-server.yml
name: Deploy API Server
on:
  push:
    branches: [main]
    paths: ['server/**']

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      mongodb:
        image: mongo:7
        ports: ['27017:27017']
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - name: Install & Test
        run: |
          cd server
          npm ci
          cp .env.example .env
          npm test
        env:
          MONGO_URI: mongodb://localhost:27017/dcc_test
          JWT_ACCESS_SECRET: test_secret_for_ci_only_64chars_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          JWT_REFRESH_SECRET: test_secret_for_ci_only_64chars_yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy
          NODE_ENV: test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      - name: Deploy via SSH
        uses: appleboy/ssh-action@v1
        with:
          host:     ${{ secrets.VPS_HOST }}
          username: deploy
          key:      ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            set -e
            cd /var/www/dcc-infotech-mern/server
            git pull origin main
            npm ci --omit=dev
            pm2 reload dcc-api --update-env
            pm2 save
            echo "Deploy complete: $(date)"
```

### 2.2 Frontend Deploy (Vercel handles automatically via git integration)
```yaml
# .github/workflows/deploy-client.yml
name: Client Quality Check
on:
  push:
    branches: [main]
    paths: ['client/**']

jobs:
  lint-and-build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: cd client && npm ci && npm run lint && npm run build
        env:
          VITE_API_URL: https://api.dccinfotech.com/api
```

---

## 3. Environment Configuration

### 3.1 Server (.env)
```bash
# Production values — stored in GitHub Secrets + VPS .env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://dcc_app:PASS@cluster.mongodb.net/dccinfotech
JWT_ACCESS_SECRET=<generate: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))">
JWT_REFRESH_SECRET=<generate: same as above>
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abc123secretkey
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG.xxxxxxxxxxxxxxxxxxxx
ADMIN_EMAIL=admin@dccinfotech.com
CLIENT_URL=https://www.dccinfotech.com
ADMIN_URL=https://admin.dccinfotech.com
CORS_ORIGINS=https://www.dccinfotech.com,https://admin.dccinfotech.com
```

### 3.2 Client / Admin (.env.production)
```bash
VITE_API_URL=https://api.dccinfotech.com/api
VITE_GOOGLE_MAPS_API_KEY=AIzaSy...
VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_SPLINE_SCENE_URL=https://prod.spline.design/scene.splinecode
```

---

## 4. Deployment Runbooks

### 4.1 First Deployment
```bash
# 1. Server side
ssh deploy@api.dccinfotech.com
cd /var/www
git clone https://github.com/your-org/dcc-infotech-mern.git
cd dcc-infotech-mern/server
npm ci --omit=dev
nano .env    # Fill all values
chmod 600 .env
mkdir -p /var/log/dcc-api
pm2 start ecosystem.config.js --env production
pm2 save

# 2. Nginx + SSL
sudo ln -s /etc/nginx/sites-available/api.dccinfotech.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d api.dccinfotech.com

# 3. Seed database
node scripts/seed.js

# 4. Verify
curl https://api.dccinfotech.com/api/health
```

### 4.2 Standard Code Deploy (CI/CD — auto)
CI/CD handles this automatically on every push to `main`.

### 4.3 Hotfix Deploy (manual, emergency)
```bash
ssh deploy@api.dccinfotech.com
cd /var/www/dcc-infotech-mern
git fetch origin
git checkout hotfix/describe-fix
cd server && npm ci --omit=dev
pm2 reload dcc-api --update-env
# Monitor logs for 5 minutes
pm2 logs dcc-api --lines 50
```

### 4.4 Rollback
```bash
ssh deploy@api.dccinfotech.com
cd /var/www/dcc-infotech-mern
git log --oneline -10   # Find previous good commit
git checkout <commit-hash>
cd server && npm ci --omit=dev
pm2 reload dcc-api --update-env
# Verify, then create fix branch
```

---

## 5. Zero-Downtime Deployment

PM2 cluster mode ensures zero-downtime:
```bash
# pm2 reload (graceful restart) vs pm2 restart (hard restart)
pm2 reload dcc-api --update-env
# PM2 starts new workers, waits for them to be ready,
# then stops old workers one by one.
# No requests dropped.
```

---

## 6. Pre-Deployment Checklist

- [ ] All tests passing locally: `npm test`
- [ ] No lint errors: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] `.env` changes documented in `.env.example`
- [ ] Database migrations applied (if any schema changes)
- [ ] Security audit checklist reviewed
- [ ] Staging environment tested (if applicable)
- [ ] Team notified of deployment window

---

## 7. Post-Deployment Verification

```bash
# API health
curl https://api.dccinfotech.com/api/health

# Homepage loads
curl -I https://www.dccinfotech.com

# Admin panel loads
curl -I https://admin.dccinfotech.com

# Certificate verification works
curl https://api.dccinfotech.com/api/certificates/verify/DCC-CERT-2025-0001

# PM2 processes healthy
pm2 status

# No errors in last 100 log lines
pm2 logs dcc-api --lines 100 --nostream | grep -i error
```

### 7.1 Automated Smoke Suite (Phase 7)

Instead of running the `curl` checks above by hand, use the Playwright smoke suite at
`e2e/tests/smoke.spec.js`, which automates the full post-deploy checklist (HTTPS load,
key page availability, admin login, `/health`, public API endpoints, CORS, certificate
verification, WhatsApp button presence):

```bash
cd e2e
PUBLIC_BASE_URL=https://www.dccinfotech.com \
ADMIN_BASE_URL=https://admin.dccinfotech.com \
API_BASE=https://api.dccinfotech.com/api \
SMOKE_ADMIN_EMAIL=admin@dccinfotech.com \
SMOKE_ADMIN_PASSWORD=<production password> \
npm run test:smoke
```

All cases must pass before the deployment is considered successful. See
`PHASE-7-PLAN.md` §5 for the manual checklist version and §10 for the rollback plan.

### 7.2 Admin SPA CI

A `deploy-admin.yml` workflow (mirroring `deploy-client.yml`) runs lint + build as a
quality gate whenever `admin/**` changes are pushed to `main`. Vercel's Git integration
performs the actual deploy for both `client/` and `admin/`.

---

## 8. Database Seeding — Path Resolution Note

`server/scripts/seed.js` loads `server/.env` by resolving the path relative to the
script file's own location (via `import.meta.url`), not `process.cwd()`. This means it
works correctly however you invoke it:

```bash
cd server && npm run seed          # ✅
cd server && node scripts/seed.js  # ✅
cd server/scripts && node seed.js  # ✅ (previously failed with "MONGO_URI undefined")
```

If `MONGO_URI` is still reported as missing, confirm `server/.env` exists and contains
a `MONGO_URI=` line — the script will print the exact path it looked for.
