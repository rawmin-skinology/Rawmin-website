# 04 — DEPLOYMENT RUNBOOK & ENVIRONMENT CONFIGURATION

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal DevOps Engineer  
**Status:** Step-by-Step Production & Staging Execution Guide

---

## 1. Environment Variables Matrix

All secret credentials and runtime configuration variables must be populated in the Render Dashboard under **Environment**:

| Environment Variable | Required | Staging Value | Production Value | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `NODE_ENV` | Yes | `production` | `production` | Enables optimized React production runtime. |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://staging.rawminskinology.com` | `https://rawminskinology.com` | Canonical URLs, Open Graph, sitemap domain. |
| `DATABASE_URL` | Yes | Staging PostgreSQL connection string | Production PostgreSQL connection string | Direct PostgreSQL connection string with SSL. |
| `NOTIFICATION_EMAIL` | Yes | `info@rawminskinology.com` | `info@rawminskinology.com` | Recipient email address for inbound leads. |
| `FROM_EMAIL` | Yes | `"RAWMIN Staging" <info@rawminskinology.com>` | `"RAWMIN Skinology" <info@rawminskinology.com>` | Sender display header. |
| `SMTP_HOST` | Yes | `smtp.gmail.com` | `smtp.gmail.com` | SMTP relay server. |
| `SMTP_PORT` | Yes | `587` | `587` | TLS port. |
| `SMTP_USER` | Yes | Google Workspace SMTP user | Google Workspace SMTP user | SMTP login username. |
| `SMTP_PASS` | Yes | App password | App password | SMTP app password. |
| `SMTP_SECURE` | Yes | `false` | `false` | False for port 587 (uses STARTTLS). |
| `ADMIN_PASSWORD` | Yes | Strong staging secret | High-entropy production password | Admin authentication key for `/admin`. |

---

## 2. Phase 4: Staging Environment Setup

### Step 1: Create Staging Database
1. In Render Dashboard, click **New +** → **PostgreSQL**.
2. Name: `rawmin-db-staging`.
3. Database: `rawmin_staging`.
4. User: `rawmin_staging_user`.
5. Region: Singapore or Frankfurt (choose nearest to target customer base).
6. Plan: **Free** or **Starter ($7/mo)**.

### Step 2: Restore Data to Staging Database
Run the verified database migration script into the staging PostgreSQL instance:
```bash
psql "postgres://rawmin_staging_user:PASSWORD@HOST:5432/rawmin_staging?sslmode=require" < data/backup_rawmin_pre_migration.sql
```

### Step 3: Create Staging Web Service
1. In Render Dashboard, click **New +** → **Web Service**.
2. Connect GitHub Repository: `rawmin-skinology/Rawmin-website`.
3. Branch: `staging` (or `main` with staging environment settings).
4. Runtime: **Node**.
5. Build Command:
   ```bash
   npm run build
   ```
6. Start Command:
   ```bash
   npm run start
   ```
7. Attach the Staging Environment Variables.
8. Deploy and verify health at the assigned `onrender.com` staging URL.

---

## 3. Phase 5: Production Environment Setup

### Step 1: Provision Production PostgreSQL
1. Create `rawmin-db-production` on Render.
2. Store the internal database URL (`postgres://...render.internal:5432/rawmin`) for web service communication (bypasses public internet, lowest latency, zero bandwidth charges).
3. Populate schema and baseline records from `data/backup_rawmin_pre_migration.sql`.

### Step 2: Provision Production Web Service
1. Create `rawmin-production` Web Service on Render.
2. Select GitHub repository: `rawmin-skinology/Rawmin-website` on branch `main`.
3. Set Plan: **Starter ($7/mo)**.
4. Auto-Deploy: **Yes** (Continuous deployment on git push to `main`).
5. Configure Health Check Path: `/api/inquiries` (GET returns 401 Unauthorized or `/` returns 200 OK).

---

## 4. Verification & Health Probes

Run automated HTTP checks immediately following deployment:
```bash
# 1. Verify Homepage
curl -I https://rawminskinology.com/

# 2. Verify Product Catalogue (SSG Check)
curl -I https://rawminskinology.com/products/skin-care/face-wash

# 3. Verify Contact Form Endpoint
curl -X POST https://rawminskinology.com/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{"name":"Health Probe","company":"Test Corp","email":"probe@example.com","phone":"9910393383","message":"Automated Health Check"}'
```

---

## 5. Rollback Procedures

If an unexpected critical regression is detected:
1. **Immediate Application Rollback:**
   - In Render Dashboard → `rawmin-production` → **Deploys**.
   - Locate the previous successful commit.
   - Click **Rollback to this deploy**. Active traffic will instantly divert back to the prior container.
2. **DNS Fallback (if live DNS was changed):**
   - Point Cloudflare DNS CNAME / A records back to Hostinger IP (`185.x.x.x`) to restore original service within 60 seconds (Cloudflare proxy ensures near-instant TTL propagation).
3. **Database Rollback:**
   - Restore point-in-time snapshot from Render Automated Backups or re-run `psql < data/backup_rawmin_pre_migration.sql`.
