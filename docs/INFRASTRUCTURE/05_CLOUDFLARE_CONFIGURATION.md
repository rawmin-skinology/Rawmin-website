# 05 — CLOUDFLARE DNS, CDN & SECURITY CONFIGURATION

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal Cloudflare Infrastructure Engineer  
**Status:** Audit Completed & Edge Configuration Blueprint Ready

---

## 1. Domain Ownership & Nameservers

- **Registrar:** **GoDaddy**
- **DNS Authority:** **Cloudflare** (Cloudflare Authoritative Nameservers).
- **Rule:** Do NOT modify registrar nameservers or transfer domain ownership away from GoDaddy. All DNS updates are executed strictly within the Cloudflare dashboard.

---

## 2. DNS Records Audit & Target Mapping

### A. Web Traffic Records (Update ONLY After Production Staging Approval)

| Type | Name | Target / Value | Proxy Status | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **CNAME** | `@` (root) | `rawmin-production.onrender.com` | **Proxied (Orange Cloud)** | Directs root apex domain to Render web cluster. |
| **CNAME** | `www` | `rawmin-production.onrender.com` | **Proxied (Orange Cloud)** | Directs `www` subdomain to Render web cluster. |
| **CNAME** | `staging` | `rawmin-staging.onrender.com` | **Proxied (Orange Cloud)** | Staging environment endpoint. |

### B. Email Records (PRESERVE 100% UNTOUCHED)
All existing mail delivery records must remain untouched to prevent disruption of business emails:
- **MX Records:** Google Workspace / Google Apps (`ASPMX.L.GOOGLE.COM`, etc.) or Hostinger mail.
- **TXT Records (SPF):** `v=spf1 include:_spf.google.com ~all` (or existing SPF string).
- **TXT Records (DKIM):** `google._domainkey` DKIM public key signature.
- **TXT Records (DMARC):** `_dmarc.rawminskinology.com` policy string (`v=DMARC1; p=quarantine; ...`).

---

## 3. SSL / TLS Security Configuration

1. **SSL/TLS Mode:** **Full (Strict)**
   - Ensures end-to-end encryption from visitor browser to Cloudflare Edge, and from Cloudflare Edge to Render's Let's Encrypt certificate.
2. **Always Use HTTPS:** **Enabled** (HTTP automatically upgrades to HTTPS with 301 Redirect).
3. **Automatic HTTPS Rewrites:** **Enabled** (Prevents mixed content warnings for legacy HTTP assets).
4. **Minimum TLS Version:** **TLS 1.2** (Disables obsolete TLS 1.0 and 1.1).
5. **Opportunistic Encryption & TLS 1.3:** **Enabled** for faster handshake latency.

---

## 4. Edge Caching & Performance Rules

Next.js has distinct caching requirements for static SSG pages vs. dynamic API routes:

### Cache Rule 1: Static Assets & Media (Edge Cache)
- **Expression:**
  ```text
  (http.request.uri.path starts_with "/_next/static/") or
  (http.request.uri.path starts_with "/images/") or
  (http.request.uri.path starts_with "/videos/") or
  (http.request.uri.path starts_with "/certificates/") or
  (http.request.uri.path eq "/favicon.ico")
  ```
- **Action:**
  - **Edge Cache TTL:** 1 month (30 days)
  - **Browser Cache TTL:** 1 week
  - **Cache Level:** Cache Everything

### Cache Rule 2: API & Dynamic Form Routes (Bypass Edge Cache)
- **Expression:**
  ```text
  (http.request.uri.path starts_with "/api/") or
  (http.request.uri.path starts_with "/admin")
  ```
- **Action:**
  - **Cache Level:** Bypass (Never Cache)
  - Ensures inquiries, rate-limit headers, and admin sessions are always evaluated directly on the Node.js server.

---

## 5. Security & WAF Protection

1. **Web Application Firewall (WAF):**
   - Enable Cloudflare Managed Free Ruleset to block known malicious user agents, scanners, and SQLi/XSS probes.
2. **Bot Fight Mode:**
   - **Enabled** to stop automated scrapers and brute-force submission bots.
3. **Rate Limiting Rule (Edge Layer):**
   - Path: `/api/inquiries`
   - Condition: More than 10 requests per 1 minute per IP.
   - Action: Block for 10 minutes (complements the internal application-level rate limiter in `app/api/inquiries/route.ts`).
