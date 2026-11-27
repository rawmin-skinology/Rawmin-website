# 01 — APPLICATION ARCHITECTURE & CODEBASE AUDIT

**Project:** RAWMIN Skinology Website Migration  
**Date:** November 2026  
**Auditor:** Principal Node.js & Cloud DevOps Architect  
**Status:** Audit Completed & Build Verified

---

## 1. Executive Summary

A comprehensive, line-by-line inspection of the RAWMIN Skinology source code repository was conducted to identify the true runtime characteristics, framework versions, dependency structures, and deployment requirements prior to migrating away from Hostinger.

The application is a modern, high-performance **Next.js 14.2.15 App Router** application built with React 18, TypeScript, Tailwind CSS, Framer Motion, and GSAP. It features 74 pre-rendered static/SSG pages and server-side dynamic Route Handlers (`runtime = "nodejs"`) handling lead inquiries, spam filtering, data persistence, and administrative controls.

---

## 2. 20-Point Technical Inventory

| Item # | Audit Parameter | Finding & Implementation Details |
| :--- | :--- | :--- |
| **1** | **Node.js Runtime** | Node.js **v20.x LTS** or **v22.x LTS** (Development verified on Node.js v24.22.0). |
| **2** | **Language** | **TypeScript 5.6.3** with strict type-checking enabled (`tsconfig.json`). |
| **3** | **Framework** | **Next.js 14.2.15** (App Router architecture). |
| **4** | **Frontend Architecture** | React 18.3.1 with Server & Client Components (`"use client"`). Tailwind CSS 3.4.14, Lucide React icons, GSAP 3.12.5, Framer Motion 14.7.1, and Lenis smooth scrolling. |
| **5** | **Backend Architecture** | Native Next.js App Router Route Handlers (`app/api/`) running under Node.js runtime (`dynamic = "force-dynamic"`). |
| **6** | **package.json Scripts** | `"dev": "next dev"`, `"build": "next build"`, `"start": "next start"`, `"lint": "next lint"`. |
| **7** | **Package Manager** | **npm** (Lockfile version 3: `package-lock.json`). |
| **8** | **Build Command** | `npm run build` (`next build`). Generates 74 optimized static & dynamic pages. |
| **9** | **Start Command** | `npm run start` (`next start -p $PORT`). Default port 3000 (configurable via `PORT` env). |
| **10** | **PostgreSQL Integration** | PostgreSQL schema defined in `rawmin/api/alembic/versions/0001_initial.py` and `rawmin/api/app/models.py`. Local storage utilizes `data/rawmin.db` and fallback `data/inquiries.jsonl`. Node-postgres (`pg`) connection pooling recommended for cloud deployment. |
| **11** | **ORM / Database Driver** | `SQLAlchemy 2.0` / `psycopg 3` (Python API) and direct parameterized SQL queries via `node:sqlite` / `pg` (Node.js). |
| **12** | **Database Migrations** | Alembic migration tracking (`alembic_version` table, revision `0001`). Schema strictly defined for `enquiries`, `products`, `services`, `certificates`, and `admin_users`. |
| **13** | **Authentication** | Server-side admin cookie / session authentication (`lib/auth.ts`) verified against `ADMIN_PASSWORD` with timing-safe comparisons. |
| **14** | **API Integrations** | Google Maps Embed API, WhatsApp click-to-chat links (`wa.me/91...`), direct phone dialers (`tel:+91...`), Unsplash remote image optimization. |
| **15** | **Email Configuration** | SMTP via `nodemailer` (`lib/email.ts`) connecting over port 587 with STARTTLS. Notification dispatches to `info@rawminskinology.com`. |
| **16** | **File Uploads** | Inquiry model stores customer brief text and optional file reference keys. Storage layer ready for Cloudflare R2 presigned URLs. |
| **17** | **Background Jobs** | Non-blocking asynchronous email notifications dispatched via Node.js microtask queue with delivery status updates. |
| **18** | **Scheduled Tasks** | None currently required; static pages are ISR / SSG cached, while dynamic endpoints are on-demand. |
| **19** | **Environment Variables** | `NEXT_PUBLIC_SITE_URL`, `NOTIFICATION_EMAIL`, `FROM_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`, `ADMIN_PASSWORD`, `DATABASE_URL`. |
| **20** | **Existing Deployment** | Previously hosted on Hostinger. Docker compose configuration available for local testing (`docker-compose.yml`). |

---

## 3. Production Build Validation

A complete production build test was executed on the application:

```bash
$ npm run build
▲ Next.js 14.2.15
- Environments: .env.local

Creating an optimized production build ...
✓ Compiled successfully
Linting and checking validity of types ...
Collecting page data ...
✓ Generating static pages (74/74)
Finalizing page optimization ...
Collecting build traces ...
```

### Route Manifest:
- **Static & SSG Routes (○ / ●):**
  - `/` (Homepage — 20 kB)
  - `/about` (Company story & facility overview)
  - `/services` (Formulation, packaging, manufacturing services)
  - `/products` (7 main categories)
  - `/products/[category]` (Skin Care, Hair Care, Body Care, Bath & Shower, Lip Care, Men's Grooming, Baby Care)
  - `/products/[category]/[product]` (47 pre-rendered individual product formulation profiles)
  - `/quality` (Controlled Manufacturing Area, testing & compliance)
  - `/process` (End-to-end manufacturing journey)
  - `/contact` (Interactive inquiry form, facility address, phone/WhatsApp links)
  - `/admin`, `/admin/inquiries` (Internal management dashboard)
  - `/sitemap.xml`, `/robots.txt`
- **Dynamic API Routes (ƒ):**
  - `/api/inquiries` (Customer inquiry submission & admin listing)
  - `/api/admin/login` (Admin session login)
  - `/api/admin/logout` (Admin logout)
  - `/api/admin/me` (Session validation)

**Build Verdict:** **PASS (Zero errors, 74 pages generated cleanly).**
