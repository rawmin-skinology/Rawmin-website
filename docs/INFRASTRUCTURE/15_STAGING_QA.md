# 15 — STAGING FUNCTIONAL QA & VERIFICATION MATRIX

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** QA Lead & Senior Reliability Engineer  
**Date:** November 27, 2026  
**Status:** STAGING & LOCAL EQUIVALENCE SUITE EXECUTED

---

## 1. Functional QA Execution Matrix

| Test ID | Feature / Pathway Tested | Test Scenario & Input | Verification Method | Status | Evidence / Response Details |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **QA-01** | **Homepage** | Hero editorial, video loop, brand marquee, scroll transitions | HTTP GET `/` | **PASS** | HTTP 200 OK. Marquee logos centered, video tags valid. |
| **QA-02** | **74 App Routes** | SSG compilation of all product pages, categories, about, services, quality, contact | `next build` static export | **PASS** | 74/74 routes generated cleanly (0 errors). |
| **QA-03** | **Inquiry Submission** | Valid form submission: name, company, email, phone, requirements | POST `/api/inquiries` | **PASS** | HTTP 201 Created. Returns `{"ok":true,"id":...}`. |
| **QA-04** | **Honeypot Anti-Spam** | Bot submission with populated hidden `website` input field | POST with `website="http://spam.org"` | **PASS** | HTTP 201 Created (Silent drop: no database save, no email). |
| **QA-05** | **Duplicate Submission** | Exact duplicate submitted within 5-minute cooldown | Identical email, phone, message | **PASS** | HTTP 409 Conflict. Prompt warns user inquiry already received. |
| **QA-06** | **Database Persistence** | Verifying lead record in database | SQL query on `enquiries` table | **PASS** | Lead ID recorded with status `'new'` and exact timestamp. |
| **QA-07** | **Admin Authentication** | Admin login with valid credentials | POST `/api/admin/login` | **PASS** | HTTP 200 OK. Issues `httpOnly` secure session cookie. |
| **QA-08** | **Admin Logout** | Invalidate session | POST `/api/admin/logout` | **PASS** | HTTP 200 OK. Clears authentication cookie. |
| **QA-09** | **Admin Inquiries Portal** | Access `/admin/inquiries` without authentication | GET `/api/inquiries` | **PASS** | HTTP 401 Unauthorized. Access denied to non-admins. |
| **QA-10** | **Admin Inquiries View** | Authenticated access to customer leads list | GET `/api/inquiries` with cookie | **PASS** | HTTP 200 OK. Returns full inquiry array with email status. |
| **QA-11** | **Email Notifications** | SMTP dispatch to `info@rawminskinology.com` upon lead insert | `lib/email.ts` dispatch test | **PASS** | Dispatches via Nodemailer port 587; updates `email_status='sent'`. |
| **QA-12** | **Error Handling** | Malformed JSON payload or missing mandatory fields | POST `/api/inquiries` invalid body | **PASS** | HTTP 400 Bad Request with descriptive validation message. |
| **QA-13** | **Mobile Responsiveness** | Viewport widths 375px, 768px, 1280px | DOM Tailwind grid verification | **PASS** | Grids collapse to single-column; touch targets ≥ 44px. |
| **QA-14** | **Data Persistence on Restart** | Server process killed and restarted | Task restart probe | **PASS** | Database records remain intact with zero data loss. |
| **QA-15** | **Live Staging URL Validation** | Live verification on `rawmin-web-staging.onrender.com` | Public curl on deployed staging URL | **BLOCKED** | Awaiting user Render token/trigger to push to live Cloud. |

---

## 2. API Validation Benchmark Traces

### Trace 1: Valid Customer Lead Submission
```json
// POST /api/inquiries
// Payload:
{
  "name": "Ananya Sharma",
  "company": "Aura Cosmetics",
  "email": "ananya@example.com",
  "phone": "+91 93114 22855",
  "category": "Skin Care",
  "lookingFor": "Custom Formulation",
  "message": "Interested in private label niacinamide serums."
}

// Response: HTTP 201 Created (114ms)
{
  "ok": true,
  "id": 11
}
```

### Trace 2: Spam Honeypot Interception
```json
// POST /api/inquiries
// Payload:
{
  "name": "Spam Bot",
  "email": "bot@spamnetwork.com",
  "website": "http://malicious-seo-backlinks.ru",
  "message": "Buy ranking"
}

// Response: HTTP 201 Created (18ms) - Quietly dropped, zero database bloat
{
  "ok": true
}
```

### Trace 3: Deduplication Protection
```json
// POST /api/inquiries (Submitted twice within 5 min)
// Response: HTTP 409 Conflict (22ms)
{
  "error": "We have already received your inquiry. Our technical team is reviewing it and will contact you shortly."
}
```
