import { NextResponse } from "next/server";
import { isValidAdminPassword, createAdminToken } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const rawText = await req.text();
    const cleanText = rawText.replace(/^\uFEFF/, "").trim();
    if (!cleanText) {
      return NextResponse.json({ error: "Empty request payload." }, { status: 400 });
    }
    const body = JSON.parse(cleanText);

    const { password } = body || {};
    if (!password || !isValidAdminPassword(password)) {
      return NextResponse.json({ error: "Invalid admin password." }, { status: 401 });
    }

    const secret = process.env.ADMIN_PASSWORD || process.env.ADMIN_SECRET_KEY || "rawmin2026";
    const token = createAdminToken(secret);
    const response = NextResponse.json({ ok: true, message: "Authenticated successfully." });
    
    response.cookies.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[ADMIN LOGIN ERROR]", msg);
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
