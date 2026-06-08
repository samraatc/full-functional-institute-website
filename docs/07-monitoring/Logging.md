# Logging Strategy
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Logging Architecture

```
Application Events
       │
       ▼
  Winston Logger
       │
  ┌────┴────────────────────────────────┐
  │                                     │
  ▼                                     ▼
Console Transport               File Transports
(dev only, colorised)     ┌─────────────────────────┐
                          │ error.log   (level≥error) │
                          │ combined.log(level≥info)  │
                          │ exceptions.log (uncaught) │
                          └─────────────────────────┘
                                     │
                               (optional)
                                     ▼
                           Logtail / Datadog
                           (remote shipping)
```

---

## 2. Winston Configuration

```js
// server/src/utils/logger.js
import winston from 'winston';
import path from 'path';

const { combine, timestamp, printf, colorize, errors, json } = winston.format;

const LOG_DIR = process.env.LOG_DIR || '/var/log/dcc-api';

// ── Custom format for console (dev) ──
const devFormat = combine(
  colorize({ all: true }),
  timestamp({ format: 'HH:mm:ss' }),
  errors({ stack: true }),
  printf(({ level, message, timestamp, stack, ...meta }) => {
    const metaStr = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
    return `${timestamp} [${level}]: ${stack || message}${metaStr}`;
  })
);

// ── JSON format for production files / log shipping ──
const prodFormat = combine(
  timestamp(),
  errors({ stack: true }),
  json()
);

const transports = [];

if (process.env.NODE_ENV === 'development') {
  transports.push(new winston.transports.Console({ format: devFormat }));
} else {
  // Production: structured JSON files
  transports.push(
    new winston.transports.File({
      filename: path.join(LOG_DIR, 'error.log'),
      level: 'error',
      format: prodFormat,
      maxsize: 10 * 1024 * 1024,   // 10MB
      maxFiles: 5,
      tailable: true,
    }),
    new winston.transports.File({
      filename: path.join(LOG_DIR, 'combined.log'),
      format: prodFormat,
      maxsize: 20 * 1024 * 1024,   // 20MB
      maxFiles: 10,
      tailable: true,
    })
  );
}

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug'),
  transports,
  exceptionHandlers: [
    new winston.transports.File({ filename: path.join(LOG_DIR, 'exceptions.log'), format: prodFormat }),
  ],
  rejectionHandlers: [
    new winston.transports.File({ filename: path.join(LOG_DIR, 'rejections.log'), format: prodFormat }),
  ],
});

export default logger;
```

---

## 3. Log Levels

| Level | Value | When to Use |
|-------|-------|-------------|
| `error` | 0 | Unhandled exceptions, failed DB queries, 5xx errors |
| `warn` | 1 | Deprecated usage, rate-limit near threshold, slow queries |
| `info` | 2 | Request/response cycle, cert issued, admission created |
| `http` | 3 | Morgan HTTP access log (all requests) |
| `debug` | 4 | Dev-only: variables, query parameters, auth flow |
| `silly` | 5 | Never used in production |

---

## 4. Morgan HTTP Access Log

```js
// server/src/app.js
import morgan from 'morgan';
import logger from './utils/logger.js';

// Pipe Morgan output through Winston
const morganStream = { write: (message) => logger.http(message.trim()) };

app.use(morgan(
  process.env.NODE_ENV === 'production'
    ? ':remote-addr :method :url :status :res[content-length] - :response-time ms'
    : 'dev',
  { stream: morganStream }
));
```

---

## 5. Structured Log Events

### 5.1 Standard Log Fields
Every log entry includes:
```json
{
  "level": "info",
  "message": "Admission created",
  "timestamp": "2026-06-01T10:30:00.000Z",
  "service": "dcc-api",
  "env": "production",
  "pid": 12345
}
```

### 5.2 Request Context Log
```js
// middleware/requestLogger.js — adds request ID to all logs in a request
import { randomUUID } from 'crypto';
import { AsyncLocalStorage } from 'async_hooks';

export const requestStorage = new AsyncLocalStorage();

export const requestLoggerMiddleware = (req, res, next) => {
  const requestId = randomUUID();
  req.requestId = requestId;
  requestStorage.run({ requestId, userId: null }, next);
};

// Usage in controller
logger.info('Admission created', {
  requestId: req.requestId,
  userId: req.user?.id,
  regNo: admission.regNo,
  courseId: req.body.courseId,
  ip: req.ip,
});
```

### 5.3 Key Business Events to Log

| Event | Level | Fields |
|-------|-------|--------|
| Admin login success | `info` | userId, role, ip |
| Admin login failure | `warn` | email (masked), ip, attempt |
| Admission created | `info` | regNo, courseId, studentEmail (masked) |
| Certificate issued | `info` | certNo, admissionId, issuedBy |
| Certificate revoked | `warn` | certNo, revokedBy, reason |
| File upload | `info` | publicId, size, type, uploadedBy |
| Enquiry submitted | `info` | source, ip |
| Rate limit hit | `warn` | ip, route, limit |
| DB query slow (>100ms) | `warn` | collection, query, duration |
| Uncaught exception | `error` | stack, message |
| API 4xx error | `info` | route, status, ip, message |
| API 5xx error | `error` | route, status, ip, stack |

---

## 6. Error Handler Integration

```js
// middleware/error.middleware.js
export const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  const isOperational = err.isOperational || false;

  // Always log with context
  logger[status >= 500 ? 'error' : 'warn']('Request error', {
    requestId: req.requestId,
    method:  req.method,
    url:     req.originalUrl,
    status,
    message: err.message,
    ip:      req.ip,
    userId:  req.user?.id,
    stack:   process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });

  // Client response — never expose stack in production
  return res.status(status).json({
    success: false,
    message: isOperational ? err.message : 'Internal server error',
    errors:  err.errors || [],
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
```

---

## 7. Log Rotation & Retention

```bash
# /etc/logrotate.d/dcc-api
/var/log/dcc-api/*.log {
    daily
    rotate 30
    compress
    delaycompress
    missingok
    notifempty
    sharedscripts
    postrotate
        pm2 reloadLogs
    endscript
}
```

| Log File | Max Size | Retention | Rotation |
|----------|---------|-----------|---------|
| error.log | 10MB × 5 files | 5 days | Daily |
| combined.log | 20MB × 10 files | 10 days | Daily |
| exceptions.log | 10MB × 3 files | 30 days | Weekly |
| access log (Morgan) | Via combined.log | Same | Same |

---

## 8. Log Querying (Common Commands)

```bash
# Last 100 error lines
tail -n 100 /var/log/dcc-api/error.log

# Errors in the last hour
awk -v d="$(date -u -d '1 hour ago' '+%Y-%m-%dT%H')" '$0 >= d' /var/log/dcc-api/error.log

# All 500 errors today
grep '"status":5' /var/log/dcc-api/combined.log | jq 'select(.status >= 500)'

# Login failures (brute force check)
grep 'login failure' /var/log/dcc-api/combined.log | jq '{ip: .ip, ts: .timestamp}' | sort | uniq -c | sort -rn

# Certificates issued today
grep 'Certificate issued' /var/log/dcc-api/combined.log | grep "$(date +%Y-%m-%d)"

# PM2 live tail
pm2 logs dcc-api --lines 50
pm2 logs dcc-api --err     # errors only
```
