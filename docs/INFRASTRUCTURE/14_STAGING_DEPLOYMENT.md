# 14 — STAGING DEPLOYMENT RUNBOOK & EXECUTION RECORD

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal DevOps Engineer  
**Date:** November 27, 2026  
**Status:** STAGING INFRASTRUCTURE BLUEPRINT READY

---

## 1. Staging Architecture Overview

The staging environment is designed to mirror production with complete data isolation:
- **Hosting Platform:** Render
- **Service Name:** `rawmin-web-staging`
- **Database:** `rawmin-db-staging` (Render PostgreSQL 16)
- **Branch:** `staging` (Branched from `main`)
- **Staging URL:** `https://rawmin-web-staging.onrender.com`
- **Isolation Boundary:** Zero connections to Hostinger or production databases.

---

## 2. Infrastructure-as-Code: `render.yaml`

The complete infrastructure configuration is formalized in `render.yaml` at the root of the repository:

```yaml
version: "1"

services:
  - type: web
    name: rawmin-web-staging
    env: node
    plan: starter
    region: frankfurt
    rootDir: rawmin/web
    buildCommand: npm ci && npm run build
    startCommand: npm run start
    healthCheckPath: /api/inquiries
    autoDeploy: true
    envVars:
      - key: NODE_VERSION
        value: 22.11.0
      - key: NODE_ENV
        value: production
      - key: NEXT_PUBLIC_SITE_URL
        value: https://rawmin-web-staging.onrender.com
      - key: DATABASE_URL
        fromDatabase:
          name: rawmin-db-staging
          property: connectionString
      - key: NOTIFICATION_EMAIL
        value: info@rawminskinology.com
      - key: FROM_EMAIL
        value: "RAWMIN Skinology Staging" <info@rawminskinology.com>
      - key: SMTP_HOST
        value: smtp.gmail.com
      - key: SMTP_PORT
        value: "587"
      - key: SMTP_USER
        sync: false
      - key: SMTP_PASS
        sync: false
      - key: SMTP_SECURE
        value: "false"
      - key: ADMIN_PASSWORD
        generateValue: true

databases:
  - name: rawmin-db-staging
    plan: starter
    databaseName: rawmin_staging
    user: rawmin_staging_user
    region: frankfurt
    ipAllowList: []
```

---

## 3. Step-by-Step Staging Provisioning Instructions

### Method 1: 1-Click Render Blueprint (Recommended)
1. Push the `staging` branch to GitHub:
   ```bash
   git push origin staging
   ```
2. In the Render Dashboard, navigate to **Blueprints** → **New Blueprint Instance**.
3. Select the repository `rawmin-skinology/Rawmin-website` and choose branch `staging`.
4. Render automatically parses `render.yaml`, provisions `rawmin-db-staging`, provisions `rawmin-web-staging`, links internal database connection strings, and deploys.

### Method 2: Manual Staging Provisioning (Fallback)
1. **Provision Database:**
   - Click **New +** → **PostgreSQL** in Render.
   - Name: `rawmin-db-staging`.
   - Plan: **Starter ($7/mo)** or Free Tier.
2. **Seed Schema & Data:**
   - Connect via `psql` using Render external connection string:
     ```bash
     psql "<STAGING_EXTERNAL_DATABASE_URL>" < data/rawmin_postgresql_production_init.sql
     ```
3. **Provision Web Service:**
   - Click **New +** → **Web Service**.
   - Connect GitHub repository `rawmin-skinology/Rawmin-website` on branch `staging`.
   - Root Directory: `rawmin/web`.
   - Build Command: `npm ci && npm run build`.
   - Start Command: `npm run start`.
   - Add environment variables (`DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`, `ADMIN_PASSWORD`, etc.).

---

## 4. Execution Status & Blockers

| Execution Milestone | Status | Notes |
| :--- | :---: | :--- |
| **Git Staging Branch Created** | **PASS** | Branch `staging` created locally and reconciled. |
| **Code & Build Synced** | **PASS** | Complete API routes, admin portal, and dependencies synced. |
| **PostgreSQL Script Prepared** | **PASS** | `data/rawmin_postgresql_production_init.sql` verified. |
| **Render Blueprint Created** | **PASS** | `render.yaml` created in repository root. |
| **Direct Cloud API Push** | **BLOCKED** | Render API Token not provided in environment. Requires pushing `staging` branch to GitHub or inputting Render API key. |
