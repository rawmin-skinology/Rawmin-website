# 10 — AUDIT CORRECTIONS & FORENSIC CODEBASE RECONCILIATION

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal Node.js Architect & DevOps Engineer  
**Date:** November 27, 2026  
**Status:** FORENSIC INVESTIGATION COMPLETED

---

## 1. Resolution of Initial Audit Inconsistencies

During the Phase 1 audit, surface-level inspection of the repository root revealed references to Python FastAPI, SQLite, PostgreSQL, Next.js 15, and Next.js 14 across different folders. A line-by-line forensic investigation was executed to resolve each inconsistency with empirical proof:

### A. The 8 Critical Architectural Inquiries

#### 1. Which directory is the canonical source repository?
* **Finding:** There are two distinct directories on the workstation:
  * Directory A: `c:\Users\Hp\Downloads\rawmin-skinology` (Contains the `.git` folder and Git metadata connected to GitHub).
  * Directory B: `C:\Users\Hp\Documents\rawmin-website-source` (The active, functional working directory where the Next.js 14 application was modified, run, and verified).
* **Forensic Evidence:**
  * Directory B contains the complete App Router API endpoints (`app/api/inquiries`, `app/api/admin/*`), the full admin portal (`app/admin/`), Nodemailer email service (`lib/email.ts`), authentication (`lib/auth.ts`), lead storage logic (`lib/inquiries.ts`), and verified node modules (`next: 14.2.15`, `nodemailer: 10.2.1`, `lucide-react: 1.61.0`).
  * Directory A's `rawmin/web` was missing `app/api/`, `app/admin/`, and `lib/inquiries.ts` because a previous sync script (`scripts/sync-to-downloads.js`) had only copied images and UI styling, omitting the backend.
* **Resolution:** `C:\Users\Hp\Documents\rawmin-website-source` is the **Canonical Code Source**, while `c:\Users\Hp\Downloads\rawmin-skinology` is the **Authoritative Git Repository**. The canonical code has now been synchronized into the Git repository under a dedicated `staging` branch.

#### 2. Which GitHub remote is authoritative?
* **Finding:** `origin = https://github.com/rawmin-skinology/Rawmin-website.git`
* **Evidence:** Inspected via `git remote -v` in `c:\Users\Hp\Downloads\rawmin-skinology`:
  ```text
  origin  https://github.com/rawmin-skinology/Rawmin-website.git (fetch)
  origin  https://github.com/rawmin-skinology/Rawmin-website.git (push)
  ```
* **Resolution:** `rawmin-skinology/Rawmin-website.git` is the sole authoritative remote.

#### 3. Which branch and commit represent production?
* **Finding:** Branch `main` at commit `5bb072446b368de8a643d97afe46cc9b650cec4c` (Author: rawmin-skinology, Date: Tue Nov 24 14:42:51 2026).
* **Evidence:** `git log -n 1` confirms commit `5bb0724` represents the latest tracked state on GitHub `origin/main`.

#### 4. Why are there multiple copies of the source code?
* **Finding:** Historical project branching. The developer extracted an update archive (`rawmin-updated.zip` — 5.9MB, Oct 26 2026) into `Documents/rawmin-website-source` to build out the full-stack Next.js features, while keeping `Downloads/rawmin-skinology` as the Git clone. A partial sync script (`sync-to-downloads.js`) was used, leaving the Git repository desynchronized from the true working backend.

#### 5. Is the Python API in `api/main.py` actively required?
* **Finding:** **NO.**
* **Forensic Evidence:**
  * Probed TCP port 8000: Port is completely closed (`TCP connect failed`).
  * Audited all active frontend files: Zero `fetch` calls, rewrites, or network references to `localhost:8000` or Python endpoints exist in the active codebase.
  * The Next.js application has native Route Handlers in `app/api/` that handle all data, auth, and notifications.

#### 6. Is the Next.js application independently responsible for all backend functionality?
* **Finding:** **YES.**
* **Evidence:**
  * Route `/api/inquiries`: Receives form submissions, validates payloads, enforces honeypot anti-spam, checks 5-minute duplicate submissions, records leads to database, and triggers Nodemailer SMTP dispatch.
  * Route `/api/admin/login`: Authenticates administrator against `ADMIN_PASSWORD` and issues secure HTTP-only cookies.
  * Route `/api/admin/inquiries`: Serves customer inquiry data with server-side authentication protection.

#### 7. Does the live application actually use PostgreSQL, SQLite or JSON?
* **Finding:** The Node.js application currently uses **SQLite 3 (`data/rawmin.db`) via Node's `DatabaseSync` (`node:sqlite`) with an append-only JSON Lines fallback (`data/inquiries.jsonl`)**.
* **Evidence:** Inspected `lib/inquiries.ts` lines 4-10 and 48-60. No PostgreSQL driver (`pg`) was implemented in the Node.js application; PostgreSQL was only referenced in the legacy Python FastAPI prototype.

#### 8. Which database does the live Hostinger deployment use?
* **Finding:** The live Hostinger deployment runs the embedded SQLite database (`data/rawmin.db`) and `data/inquiries.jsonl` within the Node.js process. Any PostgreSQL database configured on Hostinger was connected only to the deprecated Python container, not to the live Next.js website.

---

## 2. Audit Correction Matrix

| Component | Initial Inconsistent Audit Assumption | Corrected Reality | Resolution & Impact |
| :--- | :--- | :--- | :--- |
| **Backend Engine** | Believed to be dual-stack (Next.js + Python FastAPI) | **Single-stack Next.js 14 App Router** | Python service eliminated. Zero extra hosting overhead. |
| **Node.js DB Driver** | Assumed PostgreSQL ready via Alembic | **SQLite (`node:sqlite`) + JSONL** | Must add native PostgreSQL pooling (`pg`) for cloud container persistence. |
| **Git Repository** | Assumed `main` branch contained all live API code | **`main` branch was missing `app/api/` and `lib/inquiries.ts`** | Created `staging` branch and synchronized complete canonical codebase. |
| **Node.js Runtime** | Assumed Node.js 20 LTS | **Node.js 22 LTS required** (`node:sqlite` introduced in v22.5.0) | Target runtime set to Node.js 22.11.0 LTS. |
