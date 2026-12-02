# 17 — LIVE DNS & INFRASTRUCTURE BASELINE SNAPSHOT

**Captured At:** 2026-11-28T17:18:34+05:30 (Before any DNS/zone modifications)  
**Domain:** `rawminskinology.com`  
**Registrar:** `GoDaddy.com, LLC` (Registered `2025-08-21`, Expires `2027-08-21`, DNSSEC `false`)  

---

## 1. Legacy Authoritative DNS State (Prior to Migration)
- **Authoritative Nameservers:** `lia.ns.cloudflare.com`, `nash.ns.cloudflare.com` (legacy Cloudflare account)
- **Web A / AAAA (`@` and `www`):** Proxied Cloudflare IPs (`104.21.59.193`, `172.67.182.238`, `2606:4700:3034::6815:3bc1`, `2606:4700:3037::ac43:b6ee`)
- **HTTP Status at Capture:** `301` self-redirect loop on `http://` & `https://` for both `rawminskinology.com` and `www.rawminskinology.com`
- **Edge SSL Certificate:** Let's Encrypt (`CN=rawminskinology.com`, SANs `*.rawminskinology.com`, `rawminskinology.com`, valid Oct 18, 2026 – Jan 16, 2027)

### Preserved Email & Verification DNS Records
| Type | Name | Priority | Value |
| :--- | :--- | :---: | :--- |
| `MX` | `rawminskinology.com` | `1` | `aspmx.l.google.com` |
| `MX` | `rawminskinology.com` | `5` | `alt1.aspmx.l.google.com` |
| `MX` | `rawminskinology.com` | `5` | `alt2.aspmx.l.google.com` |
| `MX` | `rawminskinology.com` | `10` | `alt3.aspmx.l.google.com` |
| `MX` | `rawminskinology.com` | `10` | `alt4.aspmx.l.google.com` |
| `TXT` | `rawminskinology.com` | — | `google-site-verification=DXG4LWo7mpWY3uXwMZjjknyHDvMhrbCXVKGqpIk9gTU` |
| `TXT` | `rawminskinology.com` | — | `v=spf1 include:_spf.google.com ~all` |
| `TXT` | `rawminskinology.com` | — | `v=spf1 include:dc-aa8e722993._spfm.rawminskinology.com ~all` *(note: legacy duplicate SPF; `dc-aa8e722993._spfm` resolved `ENOTFOUND`)* |
| `TXT` | `google._domainkey.rawminskinology.com` | — | `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoIGP1E50y+40XBy9dUmGmrx6MM4MqOurkU+syHO1etJN8uuMhtcazTetNCfHGMc/8AX/7fkOUFgCoX0AQHbjdvUGtyGh+B8IPKTJYUgxGxWJGduihjhzn7dZj+CgUiGGSbohud3IABky3oNA3QBPc7yzR10zhoT94RzeXVGxl1QrbI5/tVsAideYXVsJANceOS7Z8q18D74k1pugQM621nlMy4A7VC2a7n424SYj1AEiXWsQl3BMPEWWLNFpZSQnfyaqWso4p/wMx1e3Q63XtjmwJKoZaQF362up7u0XjFDydFb3zokPXb5Sbr8DpzfxSccl7j11oAaOl/2TLeoG1wIDAQAB` |
| `TXT` | `_dmarc.rawminskinology.com` | — | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` |
| `TXT` | `_dmarc.rawminskinology.com` | — | `v=DMARC1; p=none; rua=mailto:info@rawminskinology.com` |

---

## 2. Target Cloudflare Account & Resources (`rawminskinology@gmail.com`)
- **Account ID:** `313abf3687c17d96f5d5daae1ca22e3c`
- **Zone ID:** `a02665ac8a1b2e0163b5f76d548b1d7f` (`rawminskinology.com`)
- **Assigned Target Nameservers:** `diva.ns.cloudflare.com`, `hugh.ns.cloudflare.com`
- **Workers Subdomain:** `rawminskinology.workers.dev`
- **D1 Production Database:** `rawmin-db-production` (`06cef6a2-f0f7-45c5-bbd6-64f975c92b76`, APAC)
- **D1 Staging Database:** `rawmin-db-staging` (`66286da2-90fc-44e7-9c73-7444c0a55c0f`, APAC)
