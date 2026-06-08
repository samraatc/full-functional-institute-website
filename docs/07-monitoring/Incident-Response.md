# Incident Response Plan
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Incident Classification

| Severity | Definition | Response Time | Examples |
|----------|-----------|--------------|---------|
| P1 — Critical | Site completely down or data breach | Immediate (< 30 min) | API 503, homepage 500, DB unreachable, JWT secrets leaked |
| P2 — High | Core feature broken | < 2 hours | Admission form failing, cert verify returning errors, admin login broken |
| P3 — Medium | Feature degraded, workaround exists | < 24 hours | Gallery not loading, email not sending, one page 404 |
| P4 — Low | Minor UX issue, visual glitch | Next sprint | Animation not working, typo, mobile layout off |

---

## 2. Incident Response Team

| Role | Responsibility | Contact |
|------|---------------|---------|
| Incident Commander | Coordinates response, communicates to stakeholders | Dev Lead |
| Technical Lead | Diagnoses and fixes the issue | Dev Lead |
| Client Contact | Notified for P1/P2 incidents | Director, DCC Infotech |

---

## 3. P1 Incident Runbook — Site Down

### Detection
- UptimeRobot alert email received, OR
- Client reports site unreachable

### Step 1: Confirm the Incident (5 min)
```bash
# Test API health
curl -I https://api.dccinfotech.com/api/health

# Test frontend
curl -I https://www.dccinfotech.com

# Check PM2 processes
ssh deploy@api.dccinfotech.com
pm2 status

# Check Nginx
sudo systemctl status nginx

# Check error log
tail -n 100 /var/log/dcc-api/error.log
```

### Step 2: Identify Root Cause (15 min)
```bash
# Is it the VPS?
ping api.dccinfotech.com

# Is it Nginx?
sudo nginx -t
sudo systemctl status nginx
# Fix: sudo systemctl restart nginx

# Is it Node.js?
pm2 status
pm2 logs dcc-api --lines 50
# Fix: pm2 restart dcc-api --update-env

# Is it MongoDB?
# Check Atlas dashboard — is cluster healthy?
# Check MONGO_URI in .env is correct
node -e "require('mongoose').connect(process.env.MONGO_URI).then(()=>console.log('OK')).catch(console.error)"

# Is it out of disk space?
df -h
# Fix: clean old logs, rotate
sudo logrotate -f /etc/logrotate.d/dcc-api

# Is it OOM (out of memory)?
free -h
pm2 restart dcc-api   # hard restart all workers
```

### Step 3: Communicate (while fixing)
```
Slack/WhatsApp to client:
"We are aware of an issue with the website and are actively investigating.
ETA for update: 30 minutes."
```

### Step 4: Fix & Verify
```bash
# After fix — verify health endpoint
curl https://api.dccinfotech.com/api/health

# Verify public site
curl -I https://www.dccinfotech.com

# Watch logs for 10 minutes
pm2 logs dcc-api --lines 20
```

### Step 5: Post-Incident
- Notify client: "Issue resolved. Root cause: [X]. Preventive action: [Y]."
- Write incident report (see template below)
- Create GitHub Issue for preventive fix

---

## 4. P2 Runbook — Core Feature Broken

### Admission Form Not Submitting
```bash
# 1. Check API route works
curl -X POST https://api.dccinfotech.com/api/admissions \
  -H "Content-Type: application/json" \
  -d '{"studentName":"Test","email":"t@t.com","phone":"9876543210","courseId":"xxx"}'

# 2. Check error logs for validation or DB errors
grep 'admissions' /var/log/dcc-api/error.log | tail -20

# 3. Check Multer — file upload size limit
# 4. Check CORS — admin vs public origin
# 5. Check MongoDB Atlas — is the admissions collection accessible?
```

### Certificate Verification Down
```bash
# Test directly
curl https://api.dccinfotech.com/api/certificates/verify/DCC-CERT-TEST-0001

# Check certificates collection index
# Atlas → Collections → certificates → Indexes → certNo index present?
```

### Admin Login Broken
```bash
# Test login endpoint
curl -X POST https://api.dccinfotech.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@dccinfotech.com","password":"TestPass"}'

# JWT secret changed? Check .env
grep JWT_ACCESS_SECRET server/.env

# Rate limited? Check rate limit logs
grep 'rate limit' /var/log/dcc-api/combined.log | tail -5
```

---

## 5. P1 — Security Breach Runbook

### Suspected Admin Account Compromise
```bash
# 1. Immediately revoke all sessions — change JWT secrets
nano server/.env
# Generate new JWT_ACCESS_SECRET and JWT_REFRESH_SECRET
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# 2. Restart API (invalidates all existing JWTs)
pm2 restart dcc-api --update-env

# 3. Audit admin actions in last 24h
grep 'userId' /var/log/dcc-api/combined.log | tail -200

# 4. Change compromised admin password via DB
# Atlas → Collections → users → find compromised user → update (will be re-hashed)

# 5. Notify client immediately
```

### Suspected Data Leak
1. Take API offline: `pm2 stop dcc-api`
2. Audit access logs for abnormal IP patterns
3. Check which collections were queried
4. Engage legal/privacy counsel if student PII exposed
5. File necessary breach notifications

---

## 6. Incident Report Template

```markdown
# Incident Report — [DATE]

**Incident ID:** INC-YYYY-MM-DD-001  
**Severity:** P1  
**Duration:** HH:MM — HH:MM UTC (X minutes total)  
**Reported By:** UptimeRobot alert / Client report  

## Summary
One-paragraph description of what happened and impact.

## Timeline
| Time (UTC) | Event |
|-----------|-------|
| HH:MM | Alert received |
| HH:MM | Investigation started |
| HH:MM | Root cause identified: [X] |
| HH:MM | Fix applied |
| HH:MM | Service restored; verified healthy |

## Root Cause
Detailed technical explanation of what caused the incident.

## Impact
- Estimated users affected: X
- Features unavailable: [list]
- Data loss: None / [describe if any]

## Resolution
What was done to fix the issue.

## Preventive Actions
| Action | Owner | Due Date |
|--------|-------|---------|
| Add [monitoring/test/validation] | Dev Lead | YYYY-MM-DD |
```

---

## 7. On-Call Schedule

For MVP launch period (first 4 weeks), the Dev Lead is the sole on-call contact.

| Period | On-Call | Contact |
|--------|---------|---------|
| Launch week (Wk 1) | Dev Lead | WhatsApp + phone |
| Post-launch (Wk 2–4) | Dev Lead | Email + WhatsApp |
| Ongoing | Dev Lead | Email (next business day for P3/P4) |

**Escalation path:** Developer → Client Director → (external support if required)
