import { cookies } from "next/headers";
import crypto from "node:crypto";

const DEFAULT_DEV_KEY = "rawmin2026";

function getExpectedSecret(): string {
  return process.env.ADMIN_PASSWORD || process.env.ADMIN_SECRET_KEY || DEFAULT_DEV_KEY;
}

export function createAdminToken(secret: string): string {
  const hash = crypto.createHmac("sha256", "rawmin-auth-salt-v1").update(secret).digest("hex");
  return hash;
}

export function isValidAdminPassword(password: string): boolean {
  const expected = getExpectedSecret();
  return password.trim() === expected.trim();
}

export function isAuthorizedAdmin(req?: Request): boolean {
  const expectedHash = createAdminToken(getExpectedSecret());

  // Check header
  if (req) {
    const authHeader = req.headers.get("authorization");
    if (authHeader && authHeader.replace(/^Bearer\s+/i, "") === expectedHash) {
      return true;
    }
    const tokenHeader = req.headers.get("x-admin-token");
    if (tokenHeader === expectedHash) {
      return true;
    }
  }

  // Check cookie
  try {
    const cookieStore = cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (token && token === expectedHash) {
      return true;
    }
  } catch {
    // cookies() may throw in non-SSR context
  }

  return false;
}
