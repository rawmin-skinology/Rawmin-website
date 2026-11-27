-- RAWMIN SKINOLOGY PRODUCTION POSTGRESQL 16 INITIALIZATION SCRIPT
-- Generated for Cloud Staging and Production Migration
-- Architecture: Next.js 14 / Node.js 22 LTS + PostgreSQL 16

BEGIN;

-- 1. Alembic Version Table
CREATE TABLE IF NOT EXISTS alembic_version (
    version_num VARCHAR(32) PRIMARY KEY NOT NULL
);
INSERT INTO alembic_version (version_num) VALUES ('0001') ON CONFLICT DO NOTHING;

-- 2. Admin Users Table
CREATE TABLE IF NOT EXISTS admin_users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(254) UNIQUE NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'admin',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    last_login TIMESTAMP WITH TIME ZONE
);

-- 3. Inquiries Table (Customer Leads)
CREATE TABLE IF NOT EXISTS enquiries (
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

CREATE INDEX IF NOT EXISTS ix_enquiries_email ON enquiries (email);
CREATE INDEX IF NOT EXISTS ix_enquiries_status ON enquiries (status);
CREATE INDEX IF NOT EXISTS ix_enquiries_status_created ON enquiries (status, created_at DESC);

-- 4. Products Table (Portfolio Range)
CREATE TABLE IF NOT EXISTS products (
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

CREATE INDEX IF NOT EXISTS ix_products_category ON products (category);

-- 5. Services Table
CREATE TABLE IF NOT EXISTS services (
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

-- 6. Certificates Table
CREATE TABLE IF NOT EXISTS certificates (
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

CREATE INDEX IF NOT EXISTS ix_certificates_is_public ON certificates (is_public);

-- DML Data Migration: Insert Existing Verified Data

-- Populate products (7 records)
INSERT INTO "products" ("id", "name", "slug", "category", "description", "range_items", "image", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (1, 'Skin Care & Skin Protection', 'skin-care', 'Skin Care', 'Skin care and skin-protection products for everyday care and targeted concerns.', '["Serums", "Moisturizers", "Sunscreens", "Face masks", "Scrubs", "Skin treatments"]'::jsonb, '/products/skin-care.jpg', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 10:37:28') ON CONFLICT DO NOTHING;
INSERT INTO "products" ("id", "name", "slug", "category", "description", "range_items", "image", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (2, 'Skin Cleansers', 'skin-cleansers', 'Skin Care', 'Cleansing products for different skin types and product requirements.', '["Face cleansers", "Face wash", "Cleansing products"]'::jsonb, '/products/skin-cleansers.jpg', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 10:37:28') ON CONFLICT DO NOTHING;
INSERT INTO "products" ("id", "name", "slug", "category", "description", "range_items", "image", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (3, 'Hair Care & Hair Protection', 'hair-care', 'Hair Care', 'Hair-care products for nourishment, conditioning and targeted hair and scalp care.', '["Hair conditioners", "Hair masks", "Hair serums", "Hair treatments"]'::jsonb, '/products/hair-care.jpg', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 10:37:28') ON CONFLICT DO NOTHING;
INSERT INTO "products" ("id", "name", "slug", "category", "description", "range_items", "image", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (4, 'Hair Cleansers', 'hair-cleansers', 'Hair Care', 'Hair-cleansing products for different hair-care requirements.', '["Shampoos", "Hair cleansers", "Specialised cleansing products"]'::jsonb, '/products/hair-cleansers.jpg', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 10:37:28') ON CONFLICT DO NOTHING;
INSERT INTO "products" ("id", "name", "slug", "category", "description", "range_items", "image", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (5, 'Body Care', 'body-care', 'Body Care', 'Body-care products for cleansing, nourishment and everyday routines.', '["Body cleansers", "Body oils", "Body lotions", "Body scrubs", "Body butters"]'::jsonb, '/products/body-care.jpg', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 10:37:28') ON CONFLICT DO NOTHING;
INSERT INTO "products" ("id", "name", "slug", "category", "description", "range_items", "image", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (6, 'Lip Care', 'lip-care', 'Lip Care', 'Lip-care products for nourishment and protection.', '["Lip balms", "Lip oils", "Lip scrubs", "Lip masks", "Lip butters"]'::jsonb, '/products/lip-care.jpg', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 10:37:28') ON CONFLICT DO NOTHING;
INSERT INTO "products" ("id", "name", "slug", "category", "description", "range_items", "image", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (7, 'Bath & Shower', 'bath-shower', 'Bath & Shower', 'Bath and shower products for everyday personal-care routines.', '["Bath products", "Shower products", "Body wash"]'::jsonb, '/products/bath-shower.jpg', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 10:37:28') ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('products', 'id'), COALESCE(max(id), 1)) FROM "products";

-- Populate services (5 records)
INSERT INTO "services" ("id", "name", "slug", "description", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (1, 'Private Label Manufacturing', 'private-label', 'Start from an established formulation and develop it under your own brand.', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
INSERT INTO "services" ("id", "name", "slug", "description", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (2, 'Custom Cosmetics', 'custom-formulation', 'Develop a formulation around your product brief, positioning and packaging.', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
INSERT INTO "services" ("id", "name", "slug", "description", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (3, 'Packaging Support', 'packaging', 'Packaging selection, labelling and coordination of artwork requirements.', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
INSERT INTO "services" ("id", "name", "slug", "description", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (4, 'Quality and Regulatory Support', 'quality', 'Quality-focused processes, documentation and regulatory guidance.', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
INSERT INTO "services" ("id", "name", "slug", "description", "is_published", "seo_title", "seo_description", "created_at", "updated_at") VALUES (5, 'Export Support', 'export', 'Documentation, specifications, COA and MSDS where required.', TRUE, NULL, NULL, '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('services', 'id'), COALESCE(max(id), 1)) FROM "services";

-- Populate certificates (3 records)
INSERT INTO "certificates" ("id", "title", "standard", "scope", "certificate_no", "document_url", "preview_url", "verification_status", "issue_date", "expiry_date", "is_public", "verification_notes", "created_at", "updated_at") VALUES (1, 'Good Manufacturing Practice', 'GMP', 'Manufacturing of high quality cosmetic products related to skin care and personal care.', 'GMP/092020/XXX', '/certificates/gmp.pdf', '/certificates/gmp.png', 'pending', '2026-04-02', '2029-04-01', FALSE, 'Certificate number ends in XXX and issuer not independently verified. Approve only after confirming with issuer.', '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
INSERT INTO "certificates" ("id", "title", "standard", "scope", "certificate_no", "document_url", "preview_url", "verification_status", "issue_date", "expiry_date", "is_public", "verification_notes", "created_at", "updated_at") VALUES (2, 'Quality Management System', 'ISO 9001:2015', 'Manufacturing of high quality cosmetic products related to skin care and personal care.', 'QMS/230620/XXX', '/certificates/iso-9001-2015.pdf', '/certificates/iso-9001-2015.png', 'pending', '2026-04-02', '2029-04-01', FALSE, 'Certificate number ends in XXX and issuer not independently verified. Approve only after confirming with issuer.', '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
INSERT INTO "certificates" ("id", "title", "standard", "scope", "certificate_no", "document_url", "preview_url", "verification_status", "issue_date", "expiry_date", "is_public", "verification_notes", "created_at", "updated_at") VALUES (3, 'Cosmetics GMP', 'ISO 22716:2007', 'Manufacturing of high quality cosmetic products related to skin care and personal care.', 'DRAFT', NULL, NULL, 'draft', '2025-12-01', NULL, FALSE, 'Supplied document says DRAFT. Never public until a final certificate is supplied.', '2026-10-30 09:13:32', '2026-10-30 09:13:32') ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('certificates', 'id'), COALESCE(max(id), 1)) FROM "certificates";

-- Populate enquiries (9 records)
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (1, 'Rawmin Skinology', 'DIAMOND', 'qa@rawminskinology.com', '9987675654', 'India', 'Hair Cleansers', 'Custom Formulation', '1', 'COUSTAM FORMULA', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-10-28T10:26:32.589Z', '2026-10-28T10:26:32.589Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (2, 'Aarav Mehta', 'Lumina Derma', 'aarav@luminaderma.com', '+91 9811223344', 'India', 'Skin Care', 'Custom Formulation', '2,500 units', 'Looking for peptide face serum formulation with Korean botanical actives.', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-10-28T11:20:51.321Z', '2026-10-28T11:20:51.321Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (3, 'Rawmin Team', 'Team', 'info@rawminskinology.com', '6527849127', 'India', 'Bath & Shower', 'Product Development', '1000 - 5000 units', 'inwant the product', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-11-04T06:45:33.738Z', '2026-11-04T06:45:33.738Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (4, 'Test Brand Partner', 'Aura Cosmeceuticals', 'partner@auracosmeceuticals.com', '+91 98765 43210', 'India', 'Skin Care', 'Custom Formulation', '5,000 units', 'Testing database and email integration for RAWMIN Skinology.', 'new', NULL, NULL, FALSE, FALSE, 'failed', '2026-11-04T11:23:50.204Z', '2026-11-04T11:23:50.225Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (5, 'Ritu', '3262472154', 'fgawegjcbsfggu@gmail.com', '57323587', 'India', 'Skin Care', 'Packaging Support', '1000 - 5000 units', '45237546589468', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-11-04T11:54:52.334Z', '2026-11-04T11:54:52.358Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (6, 'Live Test Customer', 'Radiance Botanicals', 'test.lead@example.com', '+91 99103 93383', 'India', 'Skin Care', 'Custom Formulation', '2,000 units', 'Testing real email delivery directly to info@rawminskinology.com.', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-11-05T05:02:07.299Z', '2026-11-05T05:02:11.867Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (7, 'Rawmin Skinology', 'DIAMOND', 'riya@rawminskinology.com', '52371527573', 'India', 'Skin Care', 'Custom Formulation', '1000 - 5000 units', 'gsfqwh xmqfy', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-11-05T05:16:56.827Z', '2026-11-05T05:17:01.103Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (8, 'Test Client', 'Botanics Co', 'client@example.com', '+91 99103 93383', 'India', 'Skin Care', 'Custom Formulation', '1,000 units', 'Test inquiry submission for verification.', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-11-13T06:04:57.312Z', '2026-11-13T06:05:00.655Z') ON CONFLICT DO NOTHING;
INSERT INTO "enquiries" ("id", "full_name", "company", "email", "phone", "country", "product_category", "service_type", "quantity", "message", "status", "assigned_to", "internal_notes", "quotation_sent", "consent", "email_status", "created_at", "updated_at") VALUES (9, 'Rawmin Skinology', 'DIAMOND', 'riya@rawminskinology.com', '52371527573', 'India', 'Other', 'Custom Formulation', '1,000 - 2,500 units', 'fhf', 'new', NULL, NULL, FALSE, FALSE, 'sent', '2026-11-13T09:37:24.083Z', '2026-11-13T09:37:28.155Z') ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('enquiries', 'id'), COALESCE(max(id), 1)) FROM "enquiries";

COMMIT;
