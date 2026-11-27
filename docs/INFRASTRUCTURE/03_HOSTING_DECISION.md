# 03 — HOSTING DECISION & PLATFORM COMPARISON

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal DevOps & Infrastructure Architect  
**Status:** Evaluation Completed & Recommendation Finalized

---

## 1. Executive Hosting Evaluation Matrix

Three candidate hosting platforms were evaluated against the real, audited requirements of the RAWMIN Skinology full-stack Next.js application:

| Evaluation Criteria | Option A: Render | Option B: Hetzner Cloud VPS (CX22) | Option C: Cloudflare Workers / Pages |
| :--- | :--- | :--- | :--- |
| **Node.js Compatibility** | **100% Native** (Node 20 / 22 LTS, standard server runtime) | **100% Native** (Bare-metal Linux OS, full control) | **Incompatible without rewrites** (V8 isolate sandbox, non-standard runtime) |
| **Next.js 14 App Router** | **Full Native Support** (SSR, SSG, dynamic Route Handlers) | **Full Native Support** (Runs `next start` behind Nginx/Caddy) | **Partial** (`@cloudflare/next-on-pages` edge adapter required) |
| **PostgreSQL Integration** | Direct connection or Render Managed PostgreSQL with internal private network | Direct connection or local Docker PostgreSQL on same host | Requires HTTP proxy / Cloudflare Hyperdrive |
| **Nodemailer / SMTP** | **Native TCP socket support** on port 587 (Standard TLS) | **Native TCP socket support** | Blocked / Requires third-party HTTP mail API (Resend/SendGrid) |
| **Deployment Simplicity** | **Git Push to Deploy** (Zero DevOps overhead, auto-builds) | **Manual setup** (SSH, systemd, Caddy/Nginx, firewall, CI/CD script) | Complex adapter build & polyfill configuration |
| **SSL / HTTPS** | Automatic Let's Encrypt managed by Render | Automatic Let's Encrypt via Caddy or Certbot | Automatic Cloudflare Universal SSL |
| **Monitoring & Logs** | Live dashboard, CPU/RAM telemetry, build history | Prometheus / Grafana / systemd journalctl | Cloudflare Analytics / Workers tail logs |
| **Maintenance Burden** | **Zero server maintenance** (Platform as a Service) | **High** (OS security updates, firewall maintenance, fail2ban) | Zero server maintenance |
| **Monthly Cost** | **$7 – $14 / month** | **~$5.00 / month** (€3.79 + backups) | ~$5 – $20 / month + refactoring costs |

---

## 2. In-Depth Candidate Analysis

### Candidate A: Render (RECOMMENDED PRIMARY OPTION)
- **Architecture Fit:** Perfect alignment. Render runs standard Node.js environments and container builds. Next.js 14 App Router compiles natively without modifying a single line of code.
- **Database Connectivity:** Render offers a managed PostgreSQL instance with daily automated backups. It can also connect to external PostgreSQL instances with zero restrictions.
- **Cost Breakdown:**
  - Web Service (Starter Plan — 512MB RAM, 0.5 vCPU, always-on): **$7.00 / month**
  - Managed PostgreSQL (Starter Plan — 1GB storage, daily backups): **$7.00 / month**
  - **Total Monthly Cost:** **$14.00 / month** (or **$7.00 / month** if retaining existing external PostgreSQL database).
- **Pros:** Fast zero-downtime deployments, preview environments for staging, automatic SSL, native rollback in 1 click, zero Linux administration time.

---

### Candidate B: Hetzner Cloud VPS (RECOMMENDED COST-OPTIMIZER)
- **Architecture Fit:** Exceptional hardware value for money. The CX22 instance provides 2 dedicated AMD/Intel vCPUs, 4GB RAM, and 40GB NVMe SSD storage.
- **Cost Breakdown:**
  - Hetzner CX22 Server: **€3.79 / month (~$4.15 USD)**
  - Automated Daily Backups: **€0.76 / month (~$0.85 USD)**
  - **Total Monthly Cost:** **~$5.00 / month** all-inclusive (both Web and PostgreSQL run on the same instance).
- **Pros:** 8x more RAM than Render Starter (4GB vs 512MB), full root access, unmetered 20TB traffic.
- **Trade-off:** Requires ongoing sysadmin effort (Ubuntu security patching, Docker compose maintenance, Nginx config).

---

### Candidate C: Cloudflare Workers (REJECTED AS APPLICATION HOST)
- **Verdict: REJECTED FOR APPLICATION HOSTING.**
- **Reasoning:**
  1. The mandate states: *"Do not choose Cloudflare Workers simply because we already use Cloudflare DNS"* and *"No unnecessary rewrites."*
  2. Cloudflare Workers run on the V8 isolate engine (`workerd`), not a full Node.js POSIX environment.
  3. `lib/email.ts` uses `nodemailer`, which requires Node.js `net.Socket` TCP connections for SMTP on port 587. Cloudflare Workers do not support arbitrary outbound TCP sockets without custom Worker TCP connect polyfills or migrating to third-party HTTP transactional email providers.
  4. Dynamic Node runtime route handlers (`runtime = "nodejs"`) and native crypto modules require invasive refactoring.
- **Cloudflare's True Role:** Cloudflare should be configured as the **Edge Reverse Proxy, DNS, WAF, CDN, and SSL layer** sitting in front of Render or Hetzner.

---

## 3. Final Recommendation & Architecture Plan

```
[ Visitor / Client Browser ]
           │
           ▼
[ GoDaddy Registrar ] ──► Points NS to Cloudflare
           │
           ▼
[ Cloudflare Edge ] (DNS, Edge SSL, WAF, CDN Caching, DDoS Protection)
           │ (Proxied HTTPS via CNAME)
           ▼
[ Render Web Service ] ($7/mo — Next.js 14 Production Server)
     │                │
     ▼                ▼
[ Nodemailer SMTP ]  [ Managed PostgreSQL ] ($7/mo — Isolated, Auto-backup)
(Google Workspace)   (Tables: enquiries, products, services, certificates)
```

**Total Estimated Running Cost:** **$14.00 / month** (all-inclusive hosting + database + edge CDN).
