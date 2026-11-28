import { NextResponse } from "next/server";
import {
  saveInquiry,
  validate,
  listInquiries,
  updateInquiryEmailStatus,
  isDuplicateSubmission,
  getInquiryById,
} from "@/lib/inquiries";
import { sendInquiryNotification } from "@/lib/email";
import { isAuthorizedAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const hits = new Map<string, number[]>(); // Simple per-IP rate limit: 10 submissions / 10 min

export async function GET(req: Request) {
  // Enforce server-side authentication for customer inquiry data
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json(
      { error: "Unauthorized. Please authenticate as an administrator to access inquiry data." },
      { status: 401 }
    );
  }

  try {
    const list = await listInquiries();
    return NextResponse.json({ ok: true, inquiries: list });
  } catch (err) {
    console.error("[INQUIRIES GET ERROR]", err);
    return NextResponse.json({ error: "Failed to read inquiries from database." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);

  if (recent.length >= 10) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes before submitting another brief." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    const rawText = await req.text();
    const cleanText = rawText.replace(/^\uFEFF/, "").trim();
    if (!cleanText) {
      return NextResponse.json({ error: "Empty request payload." }, { status: 400 });
    }
    body = JSON.parse(cleanText);
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Handle retry email action from Admin
  const rawBody = body as Record<string, unknown>;
  if (rawBody?.action === "retry_email" && rawBody?.id) {
    if (!isAuthorizedAdmin(req)) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
    const inquiry = await getInquiryById(rawBody.id as string | number);
    if (!inquiry) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    const mailResult = await sendInquiryNotification(inquiry);
    await updateInquiryEmailStatus(inquiry.id, mailResult.success ? "sent" : "failed");
    return NextResponse.json({ ok: mailResult.success, error: mailResult.error });
  }

  const v = validate(body);
  if (!v.ok) {
    return NextResponse.json({ error: v.error }, { status: 400 });
  }

  // Honeypot spam check - quietly acknowledge without saving
  if (v.spam) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  // Prevent accidental duplicate submissions
  const isDuplicate = await isDuplicateSubmission(v.data.email, v.data.phone, v.data.message);
  if (isDuplicate) {
    return NextResponse.json(
      { error: "We have already received your inquiry. Our technical team is reviewing it and will contact you shortly." },
      { status: 409 }
    );
  }

  recent.push(now);
  hits.set(ip, recent);

  try {
    // 1. Permanently save lead into PostgreSQL Database (or local dev memory)
    const rec = await saveInquiry(v.data);

    // 2. Dispatch email notification via Resend HTTP API (or SMTP fallback)
    try {
      const emailRes = await sendInquiryNotification(rec);
      await updateInquiryEmailStatus(rec.id, emailRes.success ? "sent" : "failed");
    } catch (mailErr) {
      console.error("[EMAIL NOTIFICATION FAILED]", mailErr);
      await updateInquiryEmailStatus(rec.id, "failed");
    }

    return NextResponse.json({ ok: true, id: rec.id }, { status: 201 });
  } catch (err) {
    console.error("[INQUIRY SAVE ERROR]", err);
    return NextResponse.json(
      { error: "Could not save your inquiry. Please email us directly at info@rawminskinology.com or WhatsApp us." },
      { status: 500 }
    );
  }
}
