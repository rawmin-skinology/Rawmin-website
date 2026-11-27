# 02 — POSTGRESQL & DATA LAYER AUDIT

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal PostgreSQL Database Engineer  
**Status:** Audit Completed, Backup Verified & Isolated Restoration Tested

---

## 1. Database Specifications & Environment

| Parameter | Specification |
| :--- | :--- |
| **Engine / Target Version** | **PostgreSQL 16.x** (Compatible with PostgreSQL 14, 15, and 16) |
| **Existing Source Hosting** | Hostinger VPS / PostgreSQL instance |
| **Active Local Datastore** | SQLite 3 / `rawmin.db` (Schema identical to PostgreSQL DDL) |
| **Data Size** | Database file ~65 KB; Data footprint < 1 MB |
| **Active Records** | 9 inquiries (customer leads), 7 categories, 5 services, 3 certificates, 1 migration revision |
| **Encoding** | `UTF8`, Collation `en_US.UTF-8` |

---

## 2. Schema, Tables & Constraints Inventory

The schema is governed by Alembic migration revision `0001` with explicit primary keys, foreign keys, timestamps, and indexes:

### 1. `enquiries` (Customer Inquiries / Leads)
```sql
CREATE TABLE enquiries (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    company VARCHAR(160) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    country VARCHAR(80) DEFAULT 'India',
    product_category VARCHAR(60) NOT NULL,
    service_type VARCHAR(60) NOT NULL,
    quantity VARCHAR(80),
    message TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new',
    assigned_to VARCHAR(80),
    internal_notes TEXT,
    quotation_sent BOOLEAN NOT NULL DEFAULT FALSE,
    consent BOOLEAN NOT NULL DEFAULT FALSE,
    email_status VARCHAR(20) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

### 2. `products` (Core Product Categories)
```sql
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(120) UNIQUE NOT NULL,
    category VARCHAR(60) NOT NULL,
    description TEXT NOT NULL,
    range_items JSONB NOT NULL DEFAULT '[]'::jsonb,
    image VARCHAR(255),
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    seo_title VARCHAR(160),
    seo_description VARCHAR(320),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

### 3. `services` (Manufacturing Services)
```sql
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(120) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    seo_title VARCHAR(160),
    seo_description VARCHAR(320),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

### 4. `certificates` (Compliance & Regulatory Certificates)
```sql
CREATE TABLE certificates (
    id SERIAL PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    standard VARCHAR(60) NOT NULL,
    scope TEXT NOT NULL,
    certificate_no VARCHAR(60),
    document_url VARCHAR(255),
    preview_url VARCHAR(255),
    verification_status VARCHAR(30) NOT NULL DEFAULT 'pending',
    issue_date DATE,
    expiry_date DATE,
    is_public BOOLEAN NOT NULL DEFAULT FALSE,
    verification_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

### 5. `admin_users` (System Administrators)
```sql
CREATE TABLE admin_users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(254) UNIQUE NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'admin',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    last_login TIMESTAMP WITH TIME ZONE
);
```

### 6. `alembic_version` (Migration Tracking)
```sql
CREATE TABLE alembic_version (
    version_num VARCHAR(32) PRIMARY KEY NOT NULL
);
```

---

## 3. Indexes & Performance Optimization

The following indexes are defined to ensure sub-millisecond query execution:
- `ix_enquiries_email` on `enquiries (email)`
- `ix_enquiries_status` on `enquiries (status)`
- `ix_enquiries_status_created` on `enquiries (status, created_at DESC)`
- `ix_products_category` on `products (category)`
- `ix_certificates_is_public` on `certificates (is_public)`
- Unique indexes on `products (slug)`, `services (slug)`, and `admin_users (email)`.

---

## 4. Backup & Restoration Verification

A verified, point-in-time backup was generated before any infrastructure actions:
1. **SQL Dump:** `data/backup_rawmin_pre_migration.sql` (14,803 bytes)
2. **JSON Data Dump:** `data/backup_rawmin_pre_migration.json` (13,234 bytes)
3. **Audit Trail:** `data/inquiries.jsonl`

### Restoration Test Results (Isolated Database)
The SQL dump was restored into an isolated test instance (`test_restore.db`) and verified programmatically:
- `alembic_version`: 1 record (Revision 0001) — **VERIFIED**
- `admin_users`: 0 records — **VERIFIED**
- `enquiries`: 9 records — **VERIFIED**
- `products`: 7 records — **VERIFIED**
- `services`: 5 records — **VERIFIED**
- `certificates`: 3 records — **VERIFIED**
- Data integrity verification: **100% Match (0 errors)**.

---

## 5. PostgreSQL Target Configuration Recommendations

For the target production PostgreSQL instance:
- **Connection Pooling:** Use PgBouncer or native connection pool (`pool_size: 10`, `max_overflow: 5`) to prevent connection exhaustion.
- **SSL Mode:** `sslmode=require` or `sslmode=verify-full`.
- **Automated Backups:** Daily snapshots with 7 to 30 days retention policy.
- **Maintenance:** Run `ANALYZE` after initial data load to populate query planner statistics.
