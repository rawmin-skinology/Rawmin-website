import { NextResponse } from "next/server";
import {
  isAdminAuthConfigured,
  isValidAdminPassword,
  createAdminTokenFromEnv,
} from "@/lib/auth";
import { checkAndRecordRateLimit } from "@/lib/inquiries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    if (!isAdminAuthConfigured()) {
      return NextResponse.json(
        { error: "Administrator authentication is not configured in production." },
        { status: 503 }
      );
    }

    const ip =
      req.headers.get("cf-connecting-ip") ||
      (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
      "unknown";

    try {
      const allowed = await checkAndRecordRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000);
      if (!allowed) {
        return NextResponse.json(
          { error: "Too many login attempts. Please wait 15 minutes before trying again." },
          { status: 429 }
        );
      }
    } catch (rlErr) {
      console.error("[ADMIN LOGIN RATE LIMIT ERROR]", rlErr);
    }

    const rawText = await req.text();
    const cleanText = rawText.replace(/^\uFEFF/, "").trim();
    if (!cleanText) {
      return NextResponse.json({ error: "Empty request payload." }, { status: 400 });
    }
    const body = JSON.parse(cleanText);

    const { password } = body || {};
    if (!password || typeof password !== "string" || !isValidAdminPassword(password)) {
      return NextResponse.json({ error: "Invalid admin password." }, { status: 401 });
    }

    const token = createAdminTokenFromEnv();
    if (!token) {
      return NextResponse.json({ error: "Authentication configuration error." }, { status: 503 });
    }

    const response = NextResponse.json({ ok: true, message: "Authenticated successfully." });
    response.cookies.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[ADMIN LOGIN ERROR]", msg);
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
