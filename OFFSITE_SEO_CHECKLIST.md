# Off-Site SEO, AEO & GEO Action Checklist (`rawminskinology.com`)

Use this checklist outside the codebase to reinforce the on-site SEO, AEO, and GEO foundation built in `rawmin/web`.

---

## 1. Google Search Console & Bing Webmaster Tools
- [ ] Verify domain property `sc-domain:rawminskinology.com` in **Google Search Console**.
- [ ] Submit sitemap: `https://rawminskinology.com/sitemap.xml`.
- [ ] Request indexing for key pages after deployment: `/`, `/services`, `/private-label`, `/custom-cosmetics`, `/products`, `/cosmetic-manufacturer-faridabad`, `/services/contract-cosmetic-manufacturing`, `/services/packaging`, `/services/export-support`.
- [ ] Confirm `/demos`, `/admin`, and `/insights/*` (while `draft: true`) remain excluded / `noindex`.
- [ ] Verify `https://rawminskinology.com` in **Bing Webmaster Tools** (powers ChatGPT Search / Copilot discovery) and import/submit `https://rawminskinology.com/sitemap.xml`.

## 2. Google Business Profile (Local SEO — Faridabad / Delhi-NCR)
- [ ] Claim and verify the **Google Business Profile** using the exact authoritative NAP once Sector 31 vs Sector 32 is verified against GST/factory docs:
  - **Name:** `RAWMIN Skinology` (or registered entity `Rawmin Skinology`)
  - **Address:** `Plot No. 2, Site No. 2, 14/3, Sector-31, Mathura Road, Faridabad, Haryana, India – 121003`
  - **Phone:** `+91-8178757007`
  - **Website:** `https://rawminskinology.com`
- [ ] Set primary category to **Cosmetics industry** / **Manufacturer** (and relevant secondary categories).
- [ ] Upload real, high-resolution photos of the Faridabad facility, R&D lab, filling/packaging lines, and finished product bottles (no stock mockups).
- [ ] Copy verified GBP latitude/longitude coordinates back into `lib/seo.ts` `localBusinessJsonLd()`.

## 3. B2B Directories & Indian Trade Portals (Consistent NAP Citations)
Ensure identical Name, Address, Phone, and `https://rawminskinology.com` URL across:
- [ ] **IndiaMART** (verified manufacturer listing, link to `/private-label` or `/products`)
- [ ] **TradeIndia**
- [ ] **ExportersIndia**
- [ ] **Justdial** / **Sulekha** (Faridabad industrial manufacturer listing)
- [ ] **LinkedIn Company Page** (`https://www.linkedin.com/company/rawmin-skinology/` — ensure `sameAs` in `lib/seo.ts` matches live URL)
- [ ] **Clutch / GoodFirms / Crunchbase** (if applicable for B2B contract manufacturing & D2C brand launch)

## 4. GEO & AI Citation Readiness
- [ ] Verify `https://rawminskinology.com/llms.txt` and `https://rawminskinology.com/llms-full.txt` return HTTP `200` with `text/plain` content-type.
- [ ] Verify `https://rawminskinology.com/robots.txt` allows `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, and `Applebot-Extended`.
- [ ] Monitor brand citations quarterly on Perplexity, ChatGPT Search, and Google AI Overviews for:
  - `"private label cosmetic manufacturer in India"`
  - `"custom cosmetic formulation Faridabad"`
  - `"private label skincare manufacturer Delhi NCR"`
  - `"contract cosmetic manufacturer Haryana"`
- [ ] Publish verified case studies, real MOQ/lead-time tables, and regulatory certifications (GMP / ISO 22716 / CDSCO) once confirmed in `SEO_TODO_OWNER.md`.

## 5. Technical & Core Web Vitals Post-Deploy Checks
- [ ] Run **PageSpeed Insights** / **Lighthouse** on mobile & desktop for `/`, `/products`, `/private-label`, `/cosmetic-manufacturer-faridabad`, and `/contact`.
- [ ] Confirm `canonical` tags resolve cleanly to `https://rawminskinology.com/...` with zero redirect chains (`www` -> apex 301).
- [ ] Confirm structured data passes **Google Rich Results Test** and **Schema Markup Validator** with 0 errors.
