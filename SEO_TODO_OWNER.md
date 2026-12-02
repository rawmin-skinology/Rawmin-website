# SEO, AEO & GEO Owner Verification Checklist (`rawminskinology.com`)

> [!IMPORTANT]
> Every softened or neutralised unverified claim across the codebase is logged in Section 2 below (`file`, `old text`, `new text`) so you can verify your supporting documents and restore stronger wording wherever documentation confirms it.

---

## 1. Facts & Approvals Pending Owner Confirmation

1. **Certifications & Regulatory Status**
   - [ ] Confirm exact **GMP** certificate status, issuing body, scope, and certificate number (if displayable).
   - [ ] Confirm exact **ISO 9001** and **ISO 22716** certification status (certified vs. quality-system aligned).
   - [ ] Confirm exact **FDA / CDSCO** status (state cosmetic manufacturing license / CDSCO / FDA registration vs. compliance support). **Note:** "FDA certified" is intentionally never used.
   - [ ] Provide verified PDFs or compliance document summaries if `/certificates/` links are to be restored or expanded.

2. **Address & Google Business Profile NAP**
   - [ ] Owner to confirm **Sector 31** (`Plot No. 2, Site No. 2, 14/3, Sector-31, Mathura Road, Faridabad, Haryana, India – 121003`) vs **DLF Industrial Area, Sector 32** against GST certificate and factory manufacturing license.
   - [ ] Provide verified latitude/longitude (`geo` coordinates) once confirmed so `LocalBusiness` JSON-LD `geo` can be enabled.

3. **Company Heritage, Team Experience & Capacity Figures**
   - [ ] Confirm reconciliation: *"Established in 2023, backed by a team with 15+ years of cosmetic industry experience"* (versus standalone `15+ Years` claims).
   - [ ] Verify **"2,500+ formulations"** (kept on existing page sections where present, excluded from JSON-LD and `llms.txt` until confirmed).
   - [ ] Verify **"50,000 sq. ft."** manufacturing facility claim (kept on existing page sections where present, excluded from JSON-LD and `llms.txt` until confirmed).

4. **Category Expansion & Future Dedicated Pages**
   - [ ] **Mother Care & Intimate Care:** Confirm manufacturing scope, licensing, and product line readiness for Mother Care and Intimate Care ranges before creating `/products/mother-care` or `/products/intimate-care` pages. (Currently kept only as capability sections on `/products`, excluded from `sitemap.ts`, and homepage category count is fixed at `8` via shared constant.)
   - [ ] **Korean Skincare Formulation Page (`/korean-skincare-formulation`):** Skipped for now. Confirm whether RAWMIN has documented Korean R&D partnerships, supplier MOUs, or K-beauty lab validation before creating a dedicated page. Currently framed strictly as `"Korean-inspired formulation approach"`.

5. **MOQs, Turnaround Timelines & Client/Efficacy Claims**
   - [ ] Confirm standard Minimum Order Quantities (MOQs) by category (skincare, hair care, bath & body, pet care) if you want exact numbers published for AEO/GEO comparison tables.
   - [ ] Confirm typical pilot sample turnaround and bulk production lead times.
   - [ ] Confirm efficacy/safety wording for any specialized SKUs currently softened (e.g., scalp care vs hair/beard growth, gentle daily care vs newborn/eczema/hypoallergenic/pediatrician claims).

6. **Brand Logos, Case Studies & Client Reviews**
   - [ ] Confirm legal permission to keep displaying partner brand names/logos and whether real verified client testimonials/case studies can be added later (no fake reviews or `AggregateRating` schema are included).

7. **Draft `/insights` Articles (9 Starter Topics)**
   - [ ] Review the 9 draft articles in `rawmin/web/data/insights-drafts.ts` (currently `draft: true`, `noindex`, excluded from `sitemap.ts`, and unlinked from navbar/footer). Flip `draft: false` individually once fact-checked and approved.

---

## 2. Change Log of Softened Unverified Claims (Old Text -> New Text)

> All exact replacements made during Phases 1–4 are appended below with file paths so they are 100% auditable and reversible.

| File | Location / Context | Old Text | New Text |
| :--- | :--- | :--- | :--- |
| `rawmin/web/lib/seo.ts` | `organizationJsonLd` description, `geo`, `hasCredential` | `"Premier B2B cosmetic, private label, and custom product development manufacturer in India with Korean formulation R&D. ISO 22716 & GMP accredited plant."` + `geo` + `hasCredential` | Replaced description with `POSITIONING_SENTENCE`; removed `geo` coordinates and unverified certificate `hasCredential` items until owner confirms docs |
| `rawmin/web/lib/constants.ts` | `BRAND_PILLARS` item `03` | `"15+ Years of Industry Experience"` / `"Our team brings over 15 years of experience..."` | `"Experienced Cosmetic Team"` / `"Established in 2023, backed by a team with 15+ years of cosmetic industry experience..."` |
| `rawmin/web/app/layout.tsx` | Root `keywords` | `"Korean cosmetics R&D India"`, `"GMP certified cosmetic plant"`, `"ISO 22716 cosmetics"` | `"Korean-inspired skincare formulation India"`, `"GMP-aligned cosmetic manufacturing"`, `"ISO 22716 quality systems"` |
| `rawmin/web/components/sections/scroll-flip-section.tsx` | Compliance card, stats strip & category count | `"GMP, ISO, and FDA standards"`, `"GMP • ISO • FDA"` / `"Verified Certifications"`, `<StatCounter end={10} suffix=" Categories" />` | `"GMP-aligned quality systems and quality systems aligned to ISO 22716 with regulatory documentation support"`, `"ISO 22716"` / `"Aligned Quality Systems"`, `PRODUCT_CATEGORY_COUNT` (`8 Categories`) |
| `rawmin/web/app/page.tsx` | Marquee, story, quality strip & metrics | `"GMP \| ISO \| FDA"`, `"Since 2023..."`, `"ISO-certified quality standards"`, `"FDA registration / compliance"` | `"ISO 22716 ALIGNED • GMP QUALITY SYSTEMS"`, `"Established in 2023 and backed by a team with 15+ years of cosmetic industry experience..."`, `"ISO 22716 Aligned cosmetic GMP systems"`, `"Regulatory documentation support"` |
| `rawmin/web/app/about/page.tsx` | Quality & certifications strip | `"ISO-Certified Quality Standards"`, `"FDA Registration / Compliance"` | `"ISO 22716 Aligned Quality Systems"`, `"Regulatory Documentation Support"` |
| `rawmin/web/app/services/page.tsx` | Quality & regulatory badges | `"GMP"`, `"ISO"`, `"FDA"` | `"GMP-Aligned Systems"`, `"ISO 22716 Aligned"`, `"Regulatory Documentation Support"` |
| `rawmin/web/app/private-label/page.tsx` | Quality badges & category list | `"GMP"`, `"ISO"`, `"FDA"` badges & 9-item list skipping `08` | `"GMP-Aligned Systems"`, `"ISO 22716 Aligned"`, `"Regulatory Documentation Support"` & aligned 8 catalog categories |
| `rawmin/web/app/quality/page.tsx` | Metadata, hero, badge & headers | `"ISO 9001, ISO 22716:2007, and FDA-related compliance"`, `"Verified Certifications"`, `"Verified Documentation"`, `"You Can Verify"` | `"GMP-aligned quality systems, ISO 22716-aligned manufacturing practices... compliance documentation"`, `"Quality & Compliance Documentation"`, `"Compliance Documentation"`, `"Built for Consistency"` |
| `rawmin/web/app/process/page.tsx` | Metadata & hero intro | `"Korean R&D formulation"` | `"Korean-inspired formulation R&D"` |
| `rawmin/web/app/contact/page.tsx` | Map link, iframe & GMP line | `DLF Industrial Area, Sector 32, Faridabad`, `"GMP cleanroom standards"` | `Plot No. 2, Site No. 2, 14/3, Sector-31, Mathura Road, Faridabad, Haryana 121003`, `"GMP-aligned cleanroom standards"` |
| `rawmin/web/app/products/page.tsx` | Regulatory card | `"global export compliance (EU, US FDA, ASEAN)"` | `"export documentation support"` |
| `rawmin/web/app/products/pet-care/page.tsx` | Badges, headings & body copy | `"GMP & ISO 22716 cleanroom compounding"`, `"veterinary-aligned cosmetic categories"`, `"cosmetic pharmaceutical standards"` | `"GMP-aligned & ISO 22716 quality systems"`, `"pet-care cosmetic categories"`, `"animal coat and skin requirements"` |
| `rawmin/web/app/products/[category]/[product]/page.tsx` | Product schema & compliance bar | Fake `AggregateOffer` (`lowPrice: "1.00"`), `"Dermatologist-Tested"`, `"View Quality Certifications"` | Removed fake `AggregateOffer`, replaced with `manufacturer`, `"Quality-Checked"`, `"View Quality Systems"` |
| `rawmin/web/components/layout/footer.tsx` | Bottom accreditation text | `"Certified Standards: GMP \| ISO \| FDA"` | `"Quality Systems: GMP-Aligned • ISO 22716 Aligned"` |
| `rawmin/web/components/ui/inquiry-modal.tsx` | Trust bar | `"GMP \| ISO \| FDA Compliant"` | `"GMP-Aligned \| ISO 22716 Systems"` |
| `rawmin/web/components/sections/explore-our-journey.tsx` | 2025 milestone highlight | `"GMP and ISO-compliant documentation & regulatory guidance"` | `"GMP-aligned quality systems and regulatory documentation support"` |
| `rawmin/web/components/sections/certifications-section.tsx` | Card header & badge | `"Verified Audit"`, `"verified credential"` | `"Compliance Documentation"`, `"compliance documentation"` |
| `rawmin/web/data/company-content.ts` | `ourServices` & `certifications` | `"FDA registration & compliance guidance"`, `"GMP Certified"`, `"ISO-Certified Standards (ISO 9001 & ISO 22716)"`, `"FDA Registration / FDA Compliance"` | `"Regulatory documentation support"`, `"GMP-Aligned Quality Systems"`, `"ISO 22716 Quality Systems (Aligned to ISO 9001 & ISO 22716)"`, `"Regulatory Documentation Support / Compliance Documentation"` |
| `rawmin/web/data/custom-cosmetics-content.ts` | Stat note | `"Certified GMP plant in Faridabad."` | `"Faridabad facility with GMP-aligned quality systems."` |
| `rawmin/web/data/catalog.ts` | Featured hair item | `"Anaquil Hair Growth Serum"` | `"Anaquil Scalp Care Serum"` |
| `rawmin/web/data/product-catalog.ts` | Multiple SKUs (`seoTitle`, descriptions, possibilities) | Removed `"OEM"` from all 10 `seoTitle` strings + barrier cream `seoDescription`; softened `"Korean R&D"` / `"Korean style"`, `"eczema-prone"`, `"hair growth"`, `"beard growth"`, `"hypoallergenic"`, `"pediatrician-aligned/tested"`, `"newborn skin"` | Replaced with `"Korean-inspired formulation approach"`, `"sensitive/dry skin"`, `"scalp care"`, `"beard & skin conditioning"`, `"gentle daily care"`, `"GMP-aligned / ISO 22716-aligned"` |
| `rawmin/web/data/pet-care-data.ts` | Pet shampoos, sprays & wipes | `"Hypoallergenic"` / `"Certified hypoallergenic"`, `"Certified GMP clinical compounding"`, `"hydrocortisone / veterinarian-aligned"` | `"Gentle, fragrance-free"` / `"Mild botanical ingredients"`, `"GMP-aligned quality systems"`, `"soothing botanical coat & skin relief formula"` |

---

## 3. How to Publish an Insights Article

All 9 starter guides live in `rawmin/web/data/insights-drafts.ts`. Every entry starts with `draft: true`.

1. **Edit and Fact-Check the Article**
   - Open `rawmin/web/data/insights-drafts.ts` and review the target article's `title`, `seoTitle`, `seoDescription`, `summary`, `keyTakeaways`, and `sections`.
   - Change `draft: true` to `draft: false` for that article object.
2. **What Changes Automatically on Rebuild & Deploy**
   - **Robots meta tag (`/insights/[slug]`):** `generateMetadata` in `rawmin/web/app/insights/[slug]/page.tsx` passes `noIndex: article.draft`. Once `draft` is `false`, the page stops emitting `<meta name="robots" content="noindex, follow" />` and becomes indexable (`index, follow` in production). The `/insights` hub page itself remains `noindex` until you choose to remove `noIndex: true` in `rawmin/web/app/insights/page.tsx`, and `robots.txt` does **not** disallow `/insights` in production.
   - **XML Sitemap (`/sitemap.xml`):** `rawmin/web/app/sitemap.ts` calls `getPublishedInsights()` (`INSIGHTS_ARTICLES.filter((a) => !a.draft)`), so flipping `draft: false` automatically adds `https://rawminskinology.com/insights/<slug>` to `sitemap.xml` on the next build.
3. **Optional Navigation Link**
   - Once at least 2–3 articles have `draft: false`, you can link `/insights` from the footer resources column (`rawmin/web/components/layout/footer.tsx`) and remove `noIndex: true` from `rawmin/web/app/insights/page.tsx`.

