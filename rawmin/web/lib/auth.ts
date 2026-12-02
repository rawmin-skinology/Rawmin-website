import { cookies } from "next/headers";
import crypto from "node:crypto";

const DEV_ONLY_FALLBACK = "rawmin-local-dev-only";

function getConfiguredSecret(): string | null {
  const envSecret = (process.env.ADMIN_PASSWORD || process.env.ADMIN_SECRET_KEY || "").trim();
  if (envSecret.length >= 8) {
    return envSecret;
  }
  if (process.env.NODE_ENV !== "production") {
    return envSecret || DEV_ONLY_FALLBACK;
  }
  return null;
}

export function isAdminAuthConfigured(): boolean {
  return getConfiguredSecret() !== null;
}

function timingSafeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function createAdminToken(secret: string): string {
  return crypto.createHmac("sha256", "rawmin-auth-salt-v1").update(secret).digest("hex");
}

export function createAdminTokenFromEnv(): string | null {
  const secret = getConfiguredSecret();
  if (!secret) return null;
  return createAdminToken(secret);
}

export function isValidAdminPassword(password: string): boolean {
  const expected = getConfiguredSecret();
  if (!expected) return false;
  return timingSafeEqualString(password.trim(), expected);
}

export function isAuthorizedAdmin(req?: Request): boolean {
  const expectedHash = createAdminTokenFromEnv();
  if (!expectedHash) return false;

  if (req) {
    const authHeader = req.headers.get("authorization");
    if (authHeader) {
      const bearer = authHeader.replace(/^Bearer\s+/i, "");
      if (timingSafeEqualString(bearer, expectedHash)) {
        return true;
      }
    }
    const tokenHeader = req.headers.get("x-admin-token");
    if (tokenHeader && timingSafeEqualString(tokenHeader, expectedHash)) {
      return true;
    }
  }

  try {
    const cookieStore = cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (token && timingSafeEqualString(token, expectedHash)) {
      return true;
    }
  } catch {
    // cookies() may throw outside SSR/Route Handler context
  }

  return false;
}
