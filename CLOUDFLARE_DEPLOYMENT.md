# Cloudflare Workers Deployment Guide — RAWMIN Skinology

This document details the architecture, configuration, local testing, deployment procedures, and rollback workflow for running the full-stack RAWMIN Skinology application (Next.js 14 App Router) on **Cloudflare Workers** using `@opennextjs/cloudflare`.

---

## 1. Architecture & Runtime Overview

- **Framework**: Next.js 14.2.15 (React 18, App Router, TypeScript).
- **Deployment Adapter**: `@opennextjs/cloudflare` (OpenNext for Cloudflare Workers).
- **Target Runtime**: Cloudflare Workers (V8 Isolate engine with `nodejs_compat`).
- **Static Assets**: Cloudflare Workers Static Assets binding (`ASSETS`), serving pre-rendered HTML, client JavaScript bundles, and static media directly from Cloudflare's global edge network.
- **Serverless Compute**: Dynamic route handlers (`/api/inquiries`, `/api/admin/*`, `/api/health`) execute within Cloudflare Worker isolates.
- **Database Layer**: Managed PostgreSQL (e.g., Supabase, Neon, AWS RDS, or Render PostgreSQL). Database connections in worker isolates use `withPostgresClient` / `queryPostgres` with explicit lifecycle management (`client.connect()` and `client.end()`), preventing dangling TCP sockets in frozen isolates. Cloudflare Hyperdrive can be bound for connection pooling and low-latency queries.
- **Email Service**: Resend HTTP REST API (`https://api.resend.com/emails`) utilizing edge-native `fetch`. Nodemailer SMTP fallback is preserved for offline Node.js environments.

---

## 2. Prerequisites

1. **Cloudflare Account**: Ensure you have an active Cloudflare account with Workers access.
2. **Wrangler CLI**: Installed locally in `rawmin/web` (`wrangler@^3.114.17`). Authenticate by running:
   ```bash
   npx wrangler login
   ```
3. **PostgreSQL Database**: Provision a production PostgreSQL database.
   - Recommended edge database providers: Neon Serverless PostgreSQL or Supabase.
   - Alternatively: Cloudflare Hyperdrive can be configured to accelerate queries to an existing self-hosted PostgreSQL instance.
4. **Resend Account**: Create an API key at [resend.com](https://resend.com) and verify your sending domain (e.g., `rawminskinology.com`).

---

## 3. Environment Variables & Secrets

### Public Variables (Defined in `wrangler.toml` under `[vars]`)
| Variable | Description | Example / Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical public URL of the website | `https://rawminskinology.com` |
| `NOTIFICATION_EMAIL` | Destination mailbox for customer inquiries | `info@rawminskinology.com` |
| `EMAIL_FROM` | Sender address for transactional emails | `RAWMIN Skinology <leads@rawminskinology.com>` |
| `ALLOW_DEV_FALLBACK` | Allow in-memory fallback during local tests | `"false"` in production |

### Protected Secrets (Configured via Wrangler or Cloudflare Dashboard)
Do **NOT** store these credentials in Git or `wrangler.toml`. Set them using `wrangler secret put <KEY>`:

```bash
cd rawmin/web

# 1. PostgreSQL Connection String
npx wrangler secret put DATABASE_URL
# Example value: postgresql://username:password@ep-sample-12345.us-east-1.aws.neon.tech/rawmin?sslmode=require

# 2. Administrative Authentication Password
npx wrangler secret put ADMIN_PASSWORD
# Secure production password for /admin dashboard

# 3. Resend API Key for Email Delivery
npx wrangler secret put RESEND_API_KEY
# Example value: re_123456789abcdef
```

---

## 4. Local Development & Testing

All commands must be executed from the `rawmin/web` directory:

```bash
cd rawmin/web
```

### Build the Worker Bundle
Compiles Next.js with `output: "standalone"` and bundles it into `.open-next/worker.js` and `.open-next/assets`:
```bash
npm run build:worker
```

### Preview Locally with Wrangler Miniflare
Starts Cloudflare Workers local simulation on `http://127.0.0.1:8787`:
```bash
npm run preview:worker
```

### Verify Endpoints Locally
You can test the simulated worker endpoints:
- **Health Check**: `curl -i http://127.0.0.1:8787/api/health`
- **Homepage**: `curl -i http://127.0.0.1:8787/`
- **Catalog**: `curl -i http://127.0.0.1:8787/products`
- **Lead Submission**:
  ```bash
  curl -i -X POST http://127.0.0.1:8787/api/inquiries \
    -H "Content-Type: application/json" \
    -d '{"name":"Tester","company":"Test Co","email":"test@example.com","phone":"+919999999999","message":"Testing Worker API"}'
  ```

---

## 5. Deployment Commands

### Deploy to Cloudflare Workers (Staging / Production)
From `rawmin/web`:
```bash
npm run deploy
```
*This command executes `opennextjs-cloudflare build` followed by `wrangler deploy`.*

Upon deployment completion, Wrangler will output your worker URL (e.g., `https://rawmin-skinology.<your-account>.workers.dev`).

---

## 6. Custom Domain Setup in Cloudflare

To point your custom domain (e.g., `rawminskinology.com` or `staging.rawminskinology.com`) to the Worker:

1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** → **rawmin-skinology** → **Settings** → **Domains & Routes**.
3. Click **Add** → **Custom Domain**.
4. Enter your domain: `rawminskinology.com` (or subdomain `staging.rawminskinology.com`).
5. Cloudflare will automatically configure the DNS records and issue an SSL/TLS edge certificate.

---

## 7. Rollback Procedure

Cloudflare Workers maintains an immutable deployment history with zero-downtime instant rollbacks:

1. In the Cloudflare Dashboard, navigate to **Workers & Pages** → **rawmin-skinology** → **Deployments**.
2. Select any previously known working deployment version from the timeline.
3. Click **Rollback** to immediately direct 100% of global edge traffic to that prior deployment.
4. Alternatively, roll back via CLI:
   ```bash
   npx wrangler rollback [DEPLOYMENT_ID]
   ```
