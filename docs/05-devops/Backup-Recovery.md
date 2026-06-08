# Backup & Recovery Plan
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Recovery Objectives

| Objective | Target |
|-----------|--------|
| RTO (Recovery Time Objective) | < 4 hours |
| RPO (Recovery Point Objective) | < 24 hours |

---

## 2. What Needs Backing Up

| Asset | Backup Method | Frequency | Retention | Owner |
|-------|-------------|-----------|-----------|-------|
| MongoDB Data | Atlas automated snapshots | Daily | 7 days | Atlas (automatic) |
| Cloudinary Files | Cloudinary CDN (redundant) | Continuous | Permanent | Cloudinary |
| Application Code | GitHub repository | On every commit | Permanent | GitHub |
| Nginx Config | In deployment/ folder in git | On every change | Permanent | Git |
| PM2 Config | ecosystem.config.js in git | On every change | Permanent | Git |
| Server .env | GitHub Secrets + password manager | On every change | N/A (not in git) |
| SSL Certificates | Let's Encrypt (auto-renewed) | 90 days | Auto | Certbot |
| Vercel Config | Vercel dashboard + vercel.json in git | On every change | Permanent | Git/Vercel |

---

## 3. MongoDB Atlas Backup

### 3.1 Automated Backup (M10 — included)
- Daily snapshots taken automatically at 03:00 UTC
- Retained for 7 days
- Point-in-time recovery available within retention window
- Snapshots stored in geographically redundant storage

### 3.2 Manual Snapshot (before major changes)
```bash
# Via Atlas CLI or Atlas UI
atlas backups snapshots create --clusterName dcc-cluster
```

### 3.3 Restore from Snapshot
1. Log in to MongoDB Atlas
2. Navigate: Clusters → Backup → Snapshots
3. Select snapshot → Actions → Restore
4. Options: Restore to same cluster (recommended) or restore to new cluster
5. Estimated restore time: ~15 minutes for M10

### 3.4 Manual Backup (optional, for extra safety)
```bash
# On VPS or local machine with mongodump installed
mongodump \
  --uri="mongodb+srv://dcc_app:PASS@cluster.mongodb.net/dccinfotech" \
  --out="/backup/$(date +%Y-%m-%d)"
  
# Compress
tar -czf /backup/dccinfotech-$(date +%Y-%m-%d).tar.gz /backup/$(date +%Y-%m-%d)

# Upload to Cloudinary or S3-compatible storage
```

---

## 4. Application Code Recovery

```bash
# The repository IS the backup for all code
git clone https://github.com/your-org/dcc-infotech-mern.git /var/www/dcc-infotech-mern
cd /var/www/dcc-infotech-mern/server
npm ci --omit=dev
# Restore .env from password manager / GitHub Secrets
nano .env
pm2 start ecosystem.config.js --env production
```

---

## 5. Disaster Recovery Runbook

### Scenario 1: VPS Goes Down
1. Create new DigitalOcean Droplet (same region, Ubuntu 22.04, 4GB)
2. Assign reserved IP or update DNS A record for `api.dccinfotech.com`
3. Follow Infrastructure setup guide (docs/05-devops/Infrastructure.md)
4. Clone repository and restore `.env` from secure storage
5. MongoDB Atlas: no action needed (hosted, unaffected)
6. Cloudinary: no action needed (hosted, unaffected)
7. Vercel frontends: no action needed (unaffected)
8. **ETA: 2–4 hours**

### Scenario 2: Database Corruption / Accidental Deletion
1. Log in to MongoDB Atlas → Backup → Snapshots
2. Identify last clean snapshot (before the incident)
3. Click Restore → Restore to same cluster
4. Wait ~15 minutes for restore to complete
5. Verify data integrity via admin panel
6. **ETA: 30 minutes**

### Scenario 3: Accidental Code Deletion / Bad Deploy
1. Identify last working git commit: `git log --oneline -20`
2. On VPS: `git checkout <last-good-commit>`
3. `npm ci --omit=dev && pm2 reload dcc-api --update-env`
4. Vercel: use Vercel dashboard to redeploy previous deployment
5. **ETA: 15 minutes**

### Scenario 4: API Keys Compromised (JWT secrets, DB password)
1. Immediately: `pm2 stop dcc-api` (take API offline)
2. Rotate all compromised credentials:
   - MongoDB Atlas: Create new database user; revoke old
   - Cloudinary: Regenerate API secret in dashboard
   - JWT secrets: Generate new 64-char hex values
   - SendGrid: Regenerate API key
3. Update `.env` on VPS with new values
4. `pm2 start ecosystem.config.js --env production`
5. Update GitHub Secrets for CI/CD
6. Audit access logs for any unauthorised activity
7. **ETA: 1–2 hours**

---

## 6. Backup Verification Schedule

| Check | Frequency | Method |
|-------|-----------|--------|
| Atlas snapshot exists for today | Weekly | Atlas dashboard check |
| Restore test (non-prod) | Quarterly | Restore to test cluster; verify collections |
| .env recovery drill | Quarterly | Dev lead retrieves from password manager; verifies values |
| Code recovery drill | Bi-annually | Clone to fresh environment; verify deployment |
