# Risk Register
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Risk Scoring Matrix

| Impact \ Likelihood | Low (1) | Medium (2) | High (3) |
|--------------------|---------|-----------|---------|
| **High (3)** | Medium (3) | High (6) | Critical (9) |
| **Medium (2)** | Low (2) | Medium (4) | High (6) |
| **Low (1)** | Low (1) | Low (2) | Medium (3) |

**Score:** Likelihood × Impact  
**Critical (7–9):** Immediate action | **High (5–6):** Active monitoring | **Medium (3–4):** Periodic review | **Low (1–2):** Accept

---

## 2. Risk Register

### RISK-01 — Content Delivery Delay
| Field | Detail |
|-------|--------|
| **Category** | Schedule |
| **Description** | Client does not deliver course details, photos, and text content before Phase 3 begins |
| **Likelihood** | High (3) |
| **Impact** | Medium (2) |
| **Score** | **6 — High** |
| **Mitigation** | Define content delivery deadline in Scope document; provide a content template spreadsheet; use placeholder content to unblock frontend development |
| **Contingency** | Proceed with Lorem Ipsum placeholders; final content insertion added as a separate task in Sprint 9 |
| **Owner** | Dev Lead |
| **Status** | Open |

---

### RISK-02 — Scope Creep
| Field | Detail |
|-------|--------|
| **Category** | Scope |
| **Description** | Client requests additional features (online payment, student portal, app) during development |
| **Likelihood** | High (3) |
| **Impact** | High (3) |
| **Score** | **9 — Critical** |
| **Mitigation** | All features formally documented in Scope.md; change requests require written approval and impact assessment; use "parking lot" for future phase features |
| **Contingency** | Any in-scope addition displaces lower-priority item; timeline extended accordingly with written client agreement |
| **Owner** | Dev Lead |
| **Status** | Open |

---

### RISK-03 — Third-Party Service Outage (Cloudinary, SendGrid, MongoDB Atlas)
| Field | Detail |
|-------|--------|
| **Category** | Technical / Infrastructure |
| **Description** | A key third-party service (Cloudinary, SendGrid, Atlas) experiences an outage affecting live features |
| **Likelihood** | Low (1) |
| **Impact** | High (3) |
| **Score** | **3 — Medium** |
| **Mitigation** | UptimeRobot monitors API health; MongoDB Atlas has 3-node replica set (fault tolerant); Cloudinary has 99.9% SLA |
| **Contingency** | For Cloudinary outage: uploads fail gracefully with user-facing error; For SendGrid outage: emails queue; For Atlas outage: application shows "service temporarily unavailable" |
| **Owner** | Dev Lead |
| **Status** | Open |

---

### RISK-04 — Security Breach / Data Leak
| Field | Detail |
|-------|--------|
| **Category** | Security |
| **Description** | Unauthorised access to student personal data or admin panel via vulnerability |
| **Likelihood** | Low (1) |
| **Impact** | High (3) |
| **Score** | **3 — Medium** |
| **Mitigation** | OWASP Top 10 mitigations; security audit before go-live; regular npm audit; Helmet + CORS + rate limiting; JWT with httpOnly cookies; MongoDB Atlas IP allowlist |
| **Contingency** | Follow Security Breach Runbook (Incident-Response.md); take site offline; notify affected parties; engage legal counsel |
| **Owner** | Dev Lead |
| **Status** | Open |

---

### RISK-05 — Performance Below Target on Low-End Devices
| Field | Detail |
|-------|--------|
| **Category** | Technical / UX |
| **Description** | Spline 3D hero, GSAP animations, and Framer Motion cause poor performance on low-end Android phones common in Bihar |
| **Likelihood** | Medium (2) |
| **Impact** | Medium (2) |
| **Score** | **4 — Medium** |
| **Mitigation** | Spline 3D hidden on < 768px; parallax disabled on mobile; prefers-reduced-motion support; Intersection Observer lazy loading; Vite code splitting; Cloudinary WebP auto-format |
| **Contingency** | Fall back to static hero image on mobile; remove GSAP from critical path if Lighthouse < 70 |
| **Owner** | Frontend Dev |
| **Status** | Open |

---

### RISK-06 — DNS Cutover Issues at Go-Live
| Field | Detail |
|-------|--------|
| **Category** | Infrastructure / Schedule |
| **Description** | DNS propagation delay or misconfiguration causes downtime during go-live |
| **Likelihood** | Medium (2) |
| **Impact** | High (3) |
| **Score** | **6 — High** |
| **Mitigation** | Lower TTL to 300s 48 hours before go-live; test with `dig` and multiple DNS checkers; schedule cutover on a low-traffic weekday morning |
| **Contingency** | Revert TTL; keep WordPress active as fallback for 30 days post-launch |
| **Owner** | Dev Lead |
| **Status** | Open |

---

### RISK-07 — Team Member Unavailability
| Field | Detail |
|-------|--------|
| **Category** | Resource |
| **Description** | Dev Lead or Frontend Dev unavailable for 1+ week due to illness or personal reasons |
| **Likelihood** | Low (1) |
| **Impact** | High (3) |
| **Score** | **3 — Medium** |
| **Mitigation** | Clear documentation and code comments; daily short handover notes in GitHub issues; modular codebase means tasks can be handed to a backup developer |
| **Contingency** | Hire a freelance MERN developer for 1–2 weeks to cover critical path items; timeline extended by impact period |
| **Owner** | Dev Lead |
| **Status** | Open |

---

### RISK-08 — Client Delays on UAT Sign-off
| Field | Detail |
|-------|--------|
| **Category** | Schedule |
| **Description** | Admin staff or director unavailable for UAT testing, delaying go-live |
| **Likelihood** | Medium (2) |
| **Impact** | Medium (2) |
| **Score** | **4 — Medium** |
| **Mitigation** | Schedule UAT session in Sprint planning (Week 16); provide written UAT test cases in advance; allow 1-week buffer before go-live |
| **Contingency** | Proceed to staging deployment with dev team sign-off; formal client UAT completed post-launch on a feature freeze |
| **Owner** | Dev Lead |
| **Status** | Open |

---

### RISK-09 — Spline 3D Scene Not Ready
| Field | Detail |
|-------|--------|
| **Category** | Design / Schedule |
| **Description** | UI designer does not deliver Spline 3D hero scene before Sprint 4 |
| **Likelihood** | Medium (2) |
| **Impact** | Low (1) |
| **Score** | **2 — Low** |
| **Mitigation** | Design deliverable agreed in Sprint 1; Spline scene dependency flagged in Sprint 4 kickoff |
| **Contingency** | Replace with animated CSS/SVG hero or high-quality gradient hero with Framer Motion text animation; Spline integrated later |
| **Owner** | UI Designer |
| **Status** | Open |

---

### RISK-10 — MongoDB Schema Changes After Data Entry
| Field | Detail |
|-------|--------|
| **Category** | Technical |
| **Description** | Admin enters data in production, then a schema change requires migration |
| **Likelihood** | Medium (2) |
| **Impact** | Medium (2) |
| **Score** | **4 — Medium** |
| **Mitigation** | Mongoose schema designed with optional fields and `select: false` for new additions; additive changes only after go-live; migration scripts in `server/scripts/` |
| **Contingency** | Write and test migration script on Atlas test cluster before running on production; Atlas daily backup ensures rollback is possible |
| **Owner** | Dev Lead |
| **Status** | Open |

---

## 3. Risk Summary

| Risk ID | Description | Score | Level | Status |
|---------|------------|-------|-------|--------|
| RISK-02 | Scope Creep | 9 | Critical | Open |
| RISK-01 | Content Delivery Delay | 6 | High | Open |
| RISK-06 | DNS Cutover Issues | 6 | High | Open |
| RISK-05 | Performance on Low-end Devices | 4 | Medium | Open |
| RISK-08 | UAT Delay | 4 | Medium | Open |
| RISK-10 | Schema Migration | 4 | Medium | Open |
| RISK-03 | Third-Party Outage | 3 | Medium | Open |
| RISK-04 | Security Breach | 3 | Medium | Open |
| RISK-07 | Team Unavailability | 3 | Medium | Open |
| RISK-09 | Spline Not Ready | 2 | Low | Open |

---

## 4. Risk Review Schedule

| Frequency | Review Activity |
|-----------|----------------|
| Weekly (Sprint planning) | Review top 3 open risks; update status |
| At phase completion | Reassess all open risks; close resolved risks |
| At go-live | Final risk clearance check before DNS cutover |

---

## 5. Change Log

| Date | Risk ID | Change | Updated By |
|------|---------|--------|-----------|
| June 2026 | All | Initial risk register created | Dev Lead |
