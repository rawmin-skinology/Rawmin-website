# 08 — BACKUP STRATEGY & DISASTER RECOVERY RUNBOOK

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal Database & Reliability Engineer  
**Status:** Backup Validated, Recovery Tested & Procedures Established

---

## 1. Backup Strategy Overview

To guarantee zero data loss and rapid recovery in the event of an outage, a multi-tier backup strategy is established across application data, uploaded files, and source code.

| Layer | Component | Backup Mechanism | Frequency | Retention Policy | Storage Destination |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Database** | PostgreSQL | Automated daily pg_dump snapshots | Every 24 hours | 30 days retention | Render Managed / Off-site S3 |
| **Database** | Inquiries Audit Trail | Failsafe JSONL stream (`inquiries.jsonl`) | Real-time on insert | Permanent | Server disk & git repo |
| **Files & Media** | Static Assets & Uploads | Git LFS / Cloudflare R2 | On commit / Upload | Versioned | Cloudflare R2 / GitHub |
| **Codebase** | Next.js Source | Git Version Control | On push | Permanent | GitHub (`main` branch) |

---

## 2. Point-in-Time Database Backup Procedure

### Automated Backup (Target PostgreSQL on Render)
- Render Managed PostgreSQL provides automated point-in-time recovery and daily snapshot backups.
- Backups are triggered without locking tables or degrading read performance.

### Manual On-Demand Backup CLI
Run the following script to export an immediate full database dump:
```bash
# Export PostgreSQL schema and data
pg_dump "$DATABASE_URL" \
  --format=plain \
  --no-owner \
  --no-privileges \
  --clean \
  --if-exists \
  > "data/backup_rawmin_$(date +%Y%m%d_%H%M%S).sql"
```

---

## 3. Disaster Recovery & Restoration Runbook

### Scenario A: Accidental Data Deletion or Corruption
1. **Stop Application Writes:** Temporarily set `/api/inquiries` to return 503 Maintenance Mode.
2. **Retrieve Cleanest Snapshot:** Locate the latest verified backup file:
   - `data/backup_rawmin_pre_migration.sql` (baseline verified dump)
   - Or latest automated snapshot from Render dashboard.
3. **Execute Restore:**
   ```bash
   psql "$DATABASE_URL" < data/backup_rawmin_pre_migration.sql
   ```
4. **Reconcile Offline Inquiries:** Parse `data/inquiries.jsonl` to replay any inquiries captured between snapshot creation and database recovery.
5. **Verify Row Counts:** Query `SELECT COUNT(*) FROM enquiries;` and restore traffic.

---

### Scenario B: Application Host Failure / Outage
1. **Render Failure:**
   - If Render experiences an outage, spin up the fallback Hetzner VPS or Vercel instance in under 10 minutes.
   - Deploy from GitHub `main` branch.
   - Point Cloudflare DNS CNAME to the fallback host.
2. **Cloudflare Proxy Buffer:**
   - Cloudflare Edge will continue serving cached static product pages and HTML content to visitors even while the origin server recovers (Always Online™ feature).
