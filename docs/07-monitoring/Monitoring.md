# Monitoring Guide
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Monitoring Stack

| Layer | Tool | What It Monitors | Alert Channel |
|-------|------|-----------------|---------------|
| Uptime | UptimeRobot (free) | HTTP 200 from 3 URLs every 5 min | Email + SMS |
| Process | PM2 | Node.js workers CPU/memory/restarts | pm2 monit |
| Database | MongoDB Atlas built-in | Query perf, connections, disk, ops/sec | Atlas email alerts |
| Frontend | Vercel Analytics | Web Vitals (LCP, FID, CLS) per page | Vercel dashboard |
| Errors | Winston + error.log | Application errors, uncaught exceptions | Manual review / Logtail |
| Performance | Lighthouse CI | PageSpeed score per deploy | GitHub Actions comment |

---

## 2. UptimeRobot Configuration

### Monitors to Create
| Monitor | URL | Type | Interval | Alert Threshold |
|---------|-----|------|----------|----------------|
| Public Site | https://www.dccinfotech.com | HTTP(S) | 5 min | 2 consecutive failures |
| Admin Panel | https://admin.dccinfotech.com | HTTP(S) | 5 min | 2 consecutive failures |
| API Health | https://api.dccinfotech.com/api/health | HTTP(S) | 5 min | 1 failure |
| Certificate Verify | https://api.dccinfotech.com/api/certificates/verify/DCC-CERT-TEST-0001 | HTTP(S) | 15 min | 2 failures |

### Alert Contacts
- Primary: dev@dccinfotech.com (email)
- Secondary: +91 99XXXXXXXX (SMS — requires paid plan)
- Status page: Create public status page on UptimeRobot for transparency

---

## 3. Health Check Endpoint

```js
// server/src/routes/health.routes.js
import mongoose from 'mongoose';

router.get('/health', async (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

  // Fail if DB not connected
  if (dbStatus !== 'connected') {
    return res.status(503).json({
      success: false,
      status: 'degraded',
      db: dbStatus,
      timestamp: new Date().toISOString(),
    });
  }

  res.json({
    success: true,
    status: 'ok',
    db: dbStatus,
    uptime: Math.floor(process.uptime()),
    memory: process.memoryUsage().heapUsed,
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version,
  });
});
```

---

## 4. PM2 Process Monitoring

```bash
# Live dashboard
pm2 monit

# Status snapshot
pm2 status
# ┌─────┬──────────┬─────────────┬────────┬─────────┬──────────┬─────────┐
# │ id  │ name     │ mode        │ ↺      │ status  │ cpu      │ memory  │
# ├─────┼──────────┼─────────────┼────────┼─────────┼──────────┼─────────┤
# │ 0   │ dcc-api  │ cluster     │ 0      │ online  │ 0.1%     │ 78.2mb  │
# │ 1   │ dcc-api  │ cluster     │ 0      │ online  │ 0.0%     │ 75.1mb  │
# └─────┴──────────┴─────────────┴────────┴─────────┴──────────┴─────────┘

# Key metrics to watch
pm2 info dcc-api
```

### PM2 Alert Thresholds
| Metric | Warning | Critical | Action |
|--------|---------|----------|--------|
| CPU per worker | > 70% | > 90% | Scale or investigate |
| Memory per worker | > 400MB | > 500MB | Restart (`max_memory_restart: '512M'`) |
| Restart count | > 3/hour | > 10/hour | Check error.log; rollback if needed |
| Worker offline | Any | Any | PM2 auto-restarts; alert if persists |

---

## 5. MongoDB Atlas Monitoring

### Key Metrics in Atlas Dashboard
| Metric | Warning Threshold | Critical Threshold |
|--------|------------------|-------------------|
| Connections | > 50 | > 80 (M10 max: 100) |
| Operations/sec | > 200 | > 500 |
| Replication lag | > 10s | > 60s |
| Disk usage | > 70% | > 85% |
| Query execution time | > 100ms | > 1000ms |

### Atlas Alerts to Configure
1. Navigate: Atlas → Alerts → Add New Alert
2. Set alerts for:
   - **Disk space used** > 75% → email
   - **Connections** > 80 → email
   - **Replication oplog window** < 1 hour → email
   - **Query efficiency** < 90% → email (slow queries)

### Slow Query Investigation
```js
// Enable profiler on Atlas (level 1: log slow queries > 100ms)
db.setProfilingLevel(1, { slowms: 100 });
db.system.profile.find().sort({ ts: -1 }).limit(10).pretty();
```

---

## 6. Frontend Performance Monitoring

### Vercel Analytics (built-in)
- Enable in Vercel project settings → Analytics
- Tracks: LCP, FID, CLS, TTFB per page, per country, per device

### Google Analytics 4 (GA4)
```js
// client/src/utils/analytics.js
import ReactGA from 'react-ga4';

export const initGA = () => {
  if (import.meta.env.VITE_GA4_MEASUREMENT_ID) {
    ReactGA.initialize(import.meta.env.VITE_GA4_MEASUREMENT_ID);
  }
};

export const trackPageView = (path) => {
  ReactGA.send({ hitType: 'pageview', page: path });
};

export const trackEvent = (category, action, label) => {
  ReactGA.event({ category, action, label });
};

// Track admission form start
trackEvent('Admission', 'form_start', 'step_1');
// Track certificate verification
trackEvent('Certificate', 'verify_attempt', 'cert_number');
// Track WhatsApp CTA click
trackEvent('CTA', 'whatsapp_click', 'floating_button');
```

### GA4 Key Events to Track
| Event | Trigger | Goal |
|-------|---------|------|
| `admission_start` | User opens /admission | Funnel top |
| `admission_step_complete` | Each step completed | Funnel middle |
| `admission_submitted` | Successful submission | Conversion |
| `certificate_verified` | Valid cert shown | Engagement |
| `enquiry_submitted` | Contact form success | Lead |
| `whatsapp_click` | Floating button | Lead |
| `franchise_apply_start` | /franchise/apply open | Lead |
| `course_viewed` | Course detail page | Interest |

---

## 7. Web Vitals Targets

| Metric | Good | Needs Work | Poor | Our Target |
|--------|------|-----------|------|-----------|
| LCP | < 2.5s | 2.5–4s | > 4s | < 2.5s |
| FID / INP | < 100ms | 100–300ms | > 300ms | < 100ms |
| CLS | < 0.1 | 0.1–0.25 | > 0.25 | < 0.1 |
| TTFB | < 800ms | 800ms–1.8s | > 1.8s | < 500ms |

### Performance Optimisations in Place
- **Images:** Cloudinary auto-WebP + lazy load via Intersection Observer
- **JS:** Vite code splitting; React lazy + Suspense per route
- **CSS:** Tailwind purge unused classes; critical CSS inlined
- **Fonts:** `font-display: swap`; preconnect to Google Fonts
- **Spline 3D:** lazy-loaded, hidden on mobile (< 768px)
- **Parallax:** `passive: true` scroll listener; disabled on mobile
- **API:** RTK Query caching reduces redundant requests
- **CDN:** Vercel edge CDN for all static assets

---

## 8. Daily Monitoring Checklist

Run every morning (5 minutes):

```bash
# 1. Check all PM2 workers running
pm2 status

# 2. Check error count in last 24h
grep -c '"level":"error"' /var/log/dcc-api/error.log

# 3. Check MongoDB Atlas — disk and connections
# (Atlas dashboard — visual check)

# 4. Verify UptimeRobot — all monitors green
# (uptimerobot.com — visual check or email digest)

# 5. Check last deploy status
# (GitHub Actions — last workflow run status)
```
