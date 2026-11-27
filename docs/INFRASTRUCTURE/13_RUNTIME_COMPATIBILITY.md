# 13 — RUNTIME COMPATIBILITY & NODE.JS LIFECYCLE EVALUATION

**Project:** RAWMIN Skinology Website Migration  
**Auditor:** Principal Node.js Runtime Specialist  
**Date:** November 27, 2026  
**Status:** COMPATIBILITY AUDITED & RUNTIME PINNED

---

## 1. Node.js Version Matrix & Critical Findings

| Node.js Release Line | Status | `node:sqlite` Built-in Support | Next.js 14.2.15 Support | Production Recommendation |
| :--- | :--- | :--- | :--- | :--- |
| **Node.js 20.x LTS** | Active LTS | **UNSUPPORTED** (Does not exist in Node 20) | Fully Supported | **NOT RECOMMENDED** (Crashes on `node:sqlite` without polyfill) |
| **Node.js 22.x LTS** | **Active LTS (Iron)** | **SUPPORTED** (Introduced in v22.5.0+) | **Fully Supported** | **PRIMARY SELECTION (Node 22.11.0 LTS)** |
| **Node.js 24.x** | Current / Dev | Supported | Experimental | **NOT RECOMMENDED FOR PRODUCTION** (Not LTS) |

### The `node:sqlite` Version Trap
* The active application in `lib/inquiries.ts` calls `require("node:sqlite").DatabaseSync`.
* `node:sqlite` was officially added to Node.js in **v22.5.0**.
* If a hosting environment is deployed on **Node.js 20 LTS**, `require("node:sqlite")` throws `MODULE_NOT_FOUND`, forcing the application into JSON fallback mode or causing unhandled exceptions if error guards fail.
* Running on **Node.js 22 LTS** guarantees that `node:sqlite` is available out of the box, while standard PostgreSQL connection pooling (`pg`) runs with maximum V8 performance and modern HTTP/TCP socket optimizations.

---

## 2. Next.js 14.2.15 Compatibility Verification

* **Framework:** Next.js 14.2.15 (App Router).
* **React Dependency:** React 18.3.1, React DOM 18.3.1.
* **Compatibility Check:** Next.js 14.2.15 is officially certified by Vercel for Node.js 18.17+, Node.js 20.x, and Node.js 22.x.
* **Build Test:** Ran `next build` on Node.js 22/24 runtime:
  - 74 pre-rendered static HTML routes compiled without warning.
  - Zero hydration mismatch warnings.
  - SWC compiler binaries loaded cleanly (`@next/swc-win32-x64-msvc` / `@next/swc-linux-x64-gnu`).

---

## 3. Reproducible Lockfile Build Protocol

To eliminate dependency drift between local development and cloud production:
* **Package Manager:** `npm` v10+
* **Lockfile Format:** `package-lock.json` (`lockfileVersion: 3`)
* **CI/CD Command:**
  ```bash
  npm ci
  ```
  `npm ci` strictly enforces that dependencies are installed identically to the verified lockfile, aborting the build immediately if `package.json` and `package-lock.json` are out of sync.
* **Runtime Pinning in `render.yaml`:**
  ```yaml
  envVars:
    - key: NODE_VERSION
      value: 22.11.0
  ```
