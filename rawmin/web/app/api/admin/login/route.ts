import { NextResponse } from "next/server";
import { isValidAdminPassword, createAdminToken } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { password } = await req.json();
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
  } catch {
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}
