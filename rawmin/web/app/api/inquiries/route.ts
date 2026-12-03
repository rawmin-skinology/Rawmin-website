import { NextResponse } from "next/server";
import {
  saveInquiry,
  validate,
  listInquiries,
  updateInquiryEmailStatus,
  isDuplicateSubmission,
  getInquiryById,
  deleteInquiryById,
  checkAndRecordRateLimit,
} from "@/lib/inquiries";
import { sendInquiryEmails, sendInquiryNotification } from "@/lib/email";
import { isAuthorizedAdmin } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getClientIp(req: Request): string {
  return (
    req.headers.get("cf-connecting-ip") ||
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown"
  );
}

export async function GET(req: Request) {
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

export async function DELETE(req: Request) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const url = new URL(req.url);
    let id: string | number | null = url.searchParams.get("id");
    if (!id) {
      const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
      if (body?.id !== undefined) id = String(body.id);
    }
    if (!id) {
      return NextResponse.json({ error: "Inquiry id is required." }, { status: 400 });
    }

    const deleted = await deleteInquiryById(id);
    if (!deleted) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, deletedId: id });
  } catch (err) {
    console.error("[INQUIRIES DELETE ERROR]", err);
    return NextResponse.json({ error: "Failed to delete inquiry." }, { status: 500 });
  }
}

export async function POST(req: Request) {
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

  // Admin retry_email action (authenticated)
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

  const ip = getClientIp(req);
  try {
    const allowed = await checkAndRecordRateLimit(`inquiries:${ip}`, 10, 10 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes before submitting another brief." },
        { status: 429 }
      );
    }
  } catch (rlErr) {
    console.error("[RATE LIMIT CHECK ERROR]", rlErr);
  }

  const v = validate(body);
  if (!v.ok) {
    return NextResponse.json({ error: v.error }, { status: 400 });
  }

  if (v.spam) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  try {
    const isDuplicate = await isDuplicateSubmission(v.data.email, v.data.phone, v.data.message);
    if (isDuplicate) {
      return NextResponse.json(
        { error: "We have already received your inquiry. Our technical team is reviewing it and will contact you shortly." },
        { status: 409 }
      );
    }

    const rec = await saveInquiry(v.data);

    const rawSource =
      typeof rawBody?.sourcePage === "string" ? rawBody.sourcePage.trim().slice(0, 300) : "";
    let sourcePage = rawSource;
    if (!sourcePage) {
      const referer = req.headers.get("referer");
      if (referer) {
        try {
          sourcePage = new URL(referer).pathname;
        } catch {
          sourcePage = "";
        }
      }
    }

    try {
      const emailRes = await sendInquiryEmails(rec, { sourcePage });
      await updateInquiryEmailStatus(rec.id, emailRes.ownerSent ? "sent" : "failed");
    } catch (mailErr) {
      console.error(
        "[EMAIL NOTIFICATION FAILED]",
        mailErr instanceof Error ? mailErr.message.slice(0, 120) : "Unknown error"
      );
      try {
        await updateInquiryEmailStatus(rec.id, "failed");
      } catch {
        // Keep inquiry safely persisted even if email status update fails
      }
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
