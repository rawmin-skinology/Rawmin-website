# 16 — UPDATED PRODUCTION & STAGING COST ESTIMATE

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal DevOps & Cloud Financial Engineer  
**Date:** November 27, 2026  
**Status:** COST ESTIMATION FINALIZED BASED ON REAL ARCHITECTURE

---

## 1. Architectural Cost Drivers (Post-Audit Corrections)

Following the resolution of the codebase architecture, unnecessary services were eliminated:
1. **Python API Service:** **ELIMINATED.** ($0.00 / month saved). All logic runs natively in Next.js.
2. **Background Job Worker (Celery/BullMQ):** **ELIMINATED.** ($0.00 / month saved). Asynchronous microtasks in Node.js handle email dispatches cleanly.
3. **Persistent Disk on Web Service:** **ELIMINATED.** ($0.00 / month saved). With PostgreSQL storing all lead records, the web container is stateless.

---

## 2. Production Hosting Tiers on Render

### Tier 1: Recommended Production Baseline (Starter Tier)
*Suitable for current website traffic, business inquiries, and full SEO operations.*

| Component | Provider & Plan | Specs | Monthly Cost |
| :--- | :--- | :--- | :---: |
| **Web Service** | Render Web Service (Starter) | 512 MB RAM, 0.5 CPU, Zero Downtime, Auto-deploy | **$7.00** |
| **Database** | Render PostgreSQL (Starter) | 1 GB SSD, Automated Daily Backups, Private Network | **$7.00** |
| **DNS, CDN & WAF** | Cloudflare (Free Plan) | Edge Caching, DDoS Protection, Universal SSL | **$0.00** |
| **Email SMTP** | Google Workspace (Existing) | Transactional email delivery via port 587 | **$0.00** (Existing) |
| **Domain Registrar** | GoDaddy (Existing) | Domain ownership preserved | **$0.00** (Existing) |
| **Total Production Cost** | | | **$14.00 / month** |

---

### Tier 2: Enterprise High-Concurrency Production (Standard Tier)
*Recommended if marketing campaigns or viral traffic cause concurrent visitor spikes exceeding 500 simultaneous users.*

| Component | Provider & Plan | Specs | Monthly Cost |
| :--- | :--- | :--- | :---: |
| **Web Service** | Render Web Service (Standard) | 2 GB RAM, 1 Dedicated CPU, High Concurrency | **$25.00** |
| **Database** | Render PostgreSQL (Starter) | 1 GB SSD, Automated Daily Backups | **$7.00** |
| **Edge & Security** | Cloudflare (Pro Plan optional) | Advanced WAF, Image Optimization Polish | **$20.00** (Optional) |
| **Total Enterprise Cost** | | | **$32.00 – $52.00 / month** |

---

## 3. Staging Environment Cost

| Component | Staging Plan | Notes | Monthly Cost |
| :--- | :--- | :--- | :---: |
| **Staging Web Service** | Render Starter (or Free) | Active during staging testing | **$7.00** (or $0.00) |
| **Staging PostgreSQL** | Render Free Tier (90-day trial) | Isolated database for test leads | **$0.00** |
| **Total Staging Cost** | | | **$0.00 – $7.00 / month** |

---

## 4. Summary & Recommendation

* **Target Production Cost:** **$14.00 / month** (all-inclusive).
* **Cost Comparison vs. Current Hostinger:** Comparable or lower, while replacing shared web hosting with a modern PaaS architecture, containerized reliability, dedicated PostgreSQL, automated daily backups, and git-driven CI/CD.
