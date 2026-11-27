# 11 — CANONICAL REPOSITORY & GIT RECONCILIATION

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal DevOps Engineer & Release Manager  
**Date:** November 27, 2026  
**Status:** REPOSITORY AUDITED & STAGING BRANCH CREATED

---

## 1. Authoritative Git Repository Specifications

- **Local Working Copy:** `c:\Users\Hp\Downloads\rawmin-skinology`
- **Git Authority:** `.git` directory initialized in workspace root.
- **Authoritative Remote URL:** `https://github.com/rawmin-skinology/Rawmin-website.git`
- **Production Reference Branch:** `main`
- **Production Reference Commit:** `5bb072446b368de8a643d97afe46cc9b650cec4c`
- **Commit Date:** Tue Nov 24 14:42:51 2026 +0530
- **Author:** `rawmin-skinology <info@rawminskinology.com>`

---

## 2. Codebase Discrepancy & Root Cause

A side-by-side file tree audit revealed that `c:\Users\Hp\Downloads\rawmin-skinology\rawmin\web` had diverged from the active working application in `C:\Users\Hp\Documents\rawmin-website-source`:

### Files Present in Canonical Working Directory but Missing from Git `main`:
1. `app/api/inquiries/route.ts` (Lead creation, honeypot anti-spam, duplicate prevention, SMTP email dispatch)
2. `app/api/admin/login/route.ts` (Admin session login)
3. `app/api/admin/logout/route.ts` (Admin session termination)
4. `app/api/admin/me/route.ts` (Session validation)
5. `app/admin/page.tsx` & `app/admin/layout.tsx` (Administrator login portal)
6. `app/admin/inquiries/page.tsx` (Inquiry review and management dashboard)
7. `lib/inquiries.ts` (Database persistence layer)
8. `lib/auth.ts` (Administrator session token generation and verification)
9. `lib/email.ts` (Nodemailer SMTP integration)
10. `lib/brand-colors.ts`, `lib/brand-visuals.ts`, `lib/motion.ts`, `lib/seo.ts`, `lib/utils.ts`
11. `tailwind.config.ts` (Tailwind design system tokens)
12. `package.json` & `package-lock.json` with production dependencies (`nodemailer`, `lucide-react`, `framer-motion`, `lenis`, `tailwindcss`).

### Consequence if Deployed from Unreconciled `main`:
If deployed directly from `origin/main`, the site would have lacked API route handlers, causing all customer inquiry submissions to return `404 Not Found` or trigger CORS errors.

---

## 3. Staging Branch Creation & Reconciliation Plan

In strict accordance with the non-negotiables (*"If code changes are required, create a separate reviewed branch and preserve existing production behavior"*):

1. **Created Isolated Staging Branch:**
   ```bash
   git checkout -b staging
   ```
2. **Synchronized Canonical Files:**
   - Synchronized all missing API routes, admin views, and libraries from `Documents/rawmin-website-source` into `rawmin/web/`.
   - Synchronized `package.json` and `package-lock.json`.
   - Added `render.yaml` (Render Blueprint Infrastructure-as-Code).
   - Added `data/rawmin_postgresql_production_init.sql` (PostgreSQL 16 migration script).
3. **Preserved Production `main` Branch:**
   - Branch `main` remains 100% untouched and identical to `origin/main` (commit `5bb0724`).
   - Zero changes pushed to remote `main` without explicit user sign-off.
