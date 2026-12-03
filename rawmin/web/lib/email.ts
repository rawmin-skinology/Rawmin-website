import { getCloudflareContext } from "@opennextjs/cloudflare";
import { SITE } from "./constants";
import type { Inquiry } from "./inquiries";

const RESEND_API_URL = "https://api.resend.com/emails";
const EMAIL_TIMEOUT_MS = 5000;

export interface SendInquiryEmailsResult {
  success: boolean;
  ownerSent: boolean;
  autoReplySent: boolean;
  ownerId?: string;
  autoReplyId?: string;
  error?: string;
}

interface ResendSendResult {
  ok: boolean;
  status: number;
  id?: string;
  error?: string;
}

async function getRuntimeEnv(): Promise<Record<string, string | undefined>> {
  const merged: Record<string, string | undefined> = { ...process.env };
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx?.env as unknown as Record<string, unknown> | undefined;
    if (env) {
      for (const [key, val] of Object.entries(env)) {
        if (typeof val === "string") {
          merged[key] = val;
        }
      }
    }
  } catch {
    // Fallback to process.env outside Cloudflare Workers runtime
  }
  return merged;
}

function stripCrLf(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  if (!email || /[\r\n]/.test(email) || email.length > 254 || /\.\./.test(email)) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString();
}

async function sendViaResend(
  apiKey: string,
  label: "owner" | "auto-reply",
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    text: string;
    html: string;
  }
): Promise<ResendSendResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), EMAIL_TIMEOUT_MS);

  try {
    const res = await fetch(RESEND_API_URL, {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok) {
      const id = typeof data.id === "string" ? data.id : undefined;
      console.log(`[RESEND ${label}] status=${res.status} id=${id || "unknown"}`);
      return { ok: true, status: res.status, id };
    }

    const shortErr = String(data.message || data.name || res.statusText || "Request failed").slice(0, 120);
    console.error(`[RESEND ${label}] status=${res.status} error=${shortErr}`);
    return { ok: false, status: res.status, error: shortErr };
  } catch (err: unknown) {
    const isTimeout = err instanceof Error && err.name === "AbortError";
    const shortErr = isTimeout
      ? `Timeout after ${EMAIL_TIMEOUT_MS}ms`
      : (err instanceof Error ? err.message : String(err)).slice(0, 120);
    console.error(`[RESEND ${label}] status=0 error=${shortErr}`);
    return { ok: false, status: 0, error: shortErr };
  } finally {
    clearTimeout(timer);
  }
}

function buildOwnerEmail(
  inquiry: Inquiry,
  sourcePage?: string
): { subject: string; text: string; html: string } {
  const safeName = stripCrLf(inquiry.name || "Website Visitor");
  const interest = stripCrLf(inquiry.company || inquiry.category || inquiry.lookingFor || "Product Inquiry");
  const subject = stripCrLf(`New inquiry from ${safeName} - ${interest}`).slice(0, 180);

  const timestamp = formatTimestamp(inquiry.createdAt);
  const pageLabel = stripCrLf(sourcePage || "") || "Direct / API";

  const text = [
    "New B2B Inquiry - RAWMIN Skinology",
    "",
    `Inquiry ID: #${inquiry.id}`,
    `Submitted At (UTC): ${timestamp}`,
    `Source Page: ${pageLabel}`,
    "",
    `Name: ${inquiry.name}`,
    `Company / Brand: ${inquiry.company}`,
    `Email: ${inquiry.email}`,
    `Phone / WhatsApp: ${inquiry.phone}`,
    `Country: ${inquiry.country || "India"}`,
    `Product Category: ${inquiry.category || "General"}`,
    `Engagement Model: ${inquiry.lookingFor || "Custom Formulation"}`,
    `Estimated Quantity / MOQ: ${inquiry.quantity || "Not specified"}`,
    "",
    "Message / Requirements:",
    inquiry.message,
  ].join("\n");

  const e = {
    id: escapeHtml(String(inquiry.id)),
    timestamp: escapeHtml(timestamp),
    source: escapeHtml(pageLabel),
    name: escapeHtml(inquiry.name),
    company: escapeHtml(inquiry.company),
    email: escapeHtml(inquiry.email),
    phone: escapeHtml(inquiry.phone),
    country: escapeHtml(inquiry.country || "India"),
    category: escapeHtml(inquiry.category || "General"),
    lookingFor: escapeHtml(inquiry.lookingFor || "Custom Formulation"),
    quantity: escapeHtml(inquiry.quantity || "Not specified"),
    message: escapeHtml(inquiry.message),
  };

  const html = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d6ecee;border-radius:12px;overflow:hidden;color:#144246;">
  <div style="background:#144246;padding:22px 24px;">
    <h1 style="margin:0;color:#ffffff;font-size:18px;font-weight:700;letter-spacing:0.04em;">RAWMIN SKINOLOGY</h1>
    <p style="margin:4px 0 0;color:#b2e8eb;font-size:12px;">New Website B2B Inquiry #${e.id}</p>
  </div>
  <div style="padding:24px;">
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:6px 0;color:#486e73;width:38%;">Inquiry ID</td><td style="padding:6px 0;font-weight:600;">#${e.id}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Timestamp (UTC)</td><td style="padding:6px 0;">${e.timestamp}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Source Page</td><td style="padding:6px 0;">${e.source}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Name</td><td style="padding:6px 0;font-weight:600;">${e.name}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Company / Brand</td><td style="padding:6px 0;font-weight:600;">${e.company}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Email</td><td style="padding:6px 0;">${e.email}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Phone / WhatsApp</td><td style="padding:6px 0;">${e.phone}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Country</td><td style="padding:6px 0;">${e.country}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Category</td><td style="padding:6px 0;">${e.category}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Looking For</td><td style="padding:6px 0;">${e.lookingFor}</td></tr>
      <tr><td style="padding:6px 0;color:#486e73;">Estimated MOQ</td><td style="padding:6px 0;">${e.quantity}</td></tr>
    </table>
    <div style="margin-top:16px;padding:14px;background:#f4fbfb;border:1px solid #d6ecee;border-radius:8px;">
      <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#136b75;text-transform:uppercase;">Formulation Brief</p>
      <p style="margin:0;font-size:14px;line-height:1.55;white-space:pre-wrap;">${e.message}</p>
    </div>
  </div>
</div>`.trim();

  return { subject, text, html };
}

function buildAutoReplyEmail(inquiry: Inquiry): { subject: string; text: string; html: string } {
  const subject = "We received your inquiry - RAWMIN Skinology";
  const safeName = stripCrLf(inquiry.name || "there");
  const rawMessage = stripCrLf(inquiry.message || "");
  const excerpt = rawMessage.length > 220 ? `${rawMessage.slice(0, 217)}...` : rawMessage;
  const category = stripCrLf(inquiry.category || "Cosmetic Manufacturing");

  const text = [
    `Dear ${safeName},`,
    "",
    "Thank you for contacting RAWMIN Skinology.",
    "We have received your inquiry and our team will get back to you shortly.",
    "",
    "Inquiry Summary:",
    `- Reference ID: #${inquiry.id}`,
    `- Category: ${category}`,
    `- Brief: ${excerpt}`,
    "",
    `If you need immediate assistance, reach us at ${SITE.email} or call/WhatsApp ${SITE.phone} / ${SITE.secondaryPhone}.`,
    "",
    "Regards,",
    "Team RAWMIN Skinology",
  ].join("\n");

  const e = {
    name: escapeHtml(safeName),
    id: escapeHtml(String(inquiry.id)),
    category: escapeHtml(category),
    excerpt: escapeHtml(excerpt),
    email: escapeHtml(SITE.email),
    phone: escapeHtml(SITE.phone),
    secondaryPhone: escapeHtml(SITE.secondaryPhone),
  };

  const html = `
<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d6ecee;border-radius:12px;overflow:hidden;color:#144246;">
  <div style="background:#144246;padding:22px 24px;">
    <h1 style="margin:0;color:#ffffff;font-size:18px;font-weight:700;letter-spacing:0.04em;">RAWMIN SKINOLOGY</h1>
    <p style="margin:4px 0 0;color:#b2e8eb;font-size:12px;">Private Label &amp; Custom Cosmetic Manufacturing</p>
  </div>
  <div style="padding:24px;font-size:14px;line-height:1.6;">
    <p style="margin:0 0 12px;">Dear ${e.name},</p>
    <p style="margin:0 0 14px;">Thank you for reaching out to RAWMIN Skinology. We have received your inquiry and our team will get back to you shortly.</p>
    <div style="margin:16px 0;padding:14px;background:#f4fbfb;border:1px solid #d6ecee;border-radius:8px;">
      <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#136b75;text-transform:uppercase;">Your Inquiry Summary</p>
      <p style="margin:0 0 4px;"><strong>Reference ID:</strong> #${e.id}</p>
      <p style="margin:0 0 4px;"><strong>Category:</strong> ${e.category}</p>
      <p style="margin:0;"><strong>Brief:</strong> ${e.excerpt}</p>
    </div>
    <p style="margin:14px 0;">For urgent queries, write to <a href="mailto:${e.email}" style="color:#136b75;">${e.email}</a> or reach us on phone/WhatsApp at <strong>${e.phone}</strong> / <strong>${e.secondaryPhone}</strong>.</p>
    <p style="margin:18px 0 0;">Warm regards,<br/><strong>Team RAWMIN Skinology</strong></p>
  </div>
</div>`.trim();

  return { subject, text, html };
}

export async function sendInquiryEmails(
  inquiry: Inquiry,
  options?: { sourcePage?: string; skipAutoReply?: boolean }
): Promise<SendInquiryEmailsResult> {
  const env = await getRuntimeEnv();
  const apiKey = env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    console.warn("[EMAIL SERVICE] RESEND_API_KEY is missing. Skipping inquiry email delivery.");
    return {
      success: false,
      ownerSent: false,
      autoReplySent: false,
      error: "RESEND_API_KEY missing",
    };
  }

  const notificationEmail = stripCrLf(env.NOTIFICATION_EMAIL || SITE.email);
  const fromEmail = stripCrLf(
    env.EMAIL_FROM || env.FROM_EMAIL || "RAWMIN Skinology <info@rawminskinology.com>"
  );
  const inquirerEmail = stripCrLf(inquiry.email || "");
  const inquirerEmailValid = isValidEmail(inquirerEmail);

  const ownerContent = buildOwnerEmail(inquiry, options?.sourcePage);
  const ownerPromise = sendViaResend(apiKey, "owner", {
    from: fromEmail,
    to: [notificationEmail],
    ...(inquirerEmailValid ? { reply_to: inquirerEmail } : {}),
    subject: ownerContent.subject,
    text: ownerContent.text,
    html: ownerContent.html,
  });

  let autoReplyPromise: Promise<ResendSendResult> | null = null;
  if (!options?.skipAutoReply) {
    if (inquirerEmailValid) {
      const autoReplyContent = buildAutoReplyEmail(inquiry);
      autoReplyPromise = sendViaResend(apiKey, "auto-reply", {
        from: fromEmail,
        to: [inquirerEmail],
        reply_to: notificationEmail,
        subject: autoReplyContent.subject,
        text: autoReplyContent.text,
        html: autoReplyContent.html,
      });
    } else {
      console.warn("[RESEND auto-reply] Skipped due to invalid inquirer email format.");
    }
  }

  const [ownerOutcome, autoReplyOutcome] = await Promise.allSettled([
    ownerPromise,
    autoReplyPromise ?? Promise.resolve<ResendSendResult>({ ok: false, status: 0, error: "Skipped" }),
  ]);

  const ownerRes =
    ownerOutcome.status === "fulfilled"
      ? ownerOutcome.value
      : { ok: false, status: 0, error: "Unexpected rejection" };
  const autoReplyRes =
    autoReplyOutcome.status === "fulfilled"
      ? autoReplyOutcome.value
      : { ok: false, status: 0, error: "Unexpected rejection" };

  return {
    success: ownerRes.ok,
    ownerSent: ownerRes.ok,
    autoReplySent: autoReplyRes.ok,
    ownerId: ownerRes.id,
    autoReplyId: autoReplyRes.id,
    error: ownerRes.ok ? undefined : ownerRes.error,
  };
}

export async function sendInquiryNotification(
  inquiry: Inquiry
): Promise<{ success: boolean; error?: string }> {
  const res = await sendInquiryEmails(inquiry, { skipAutoReply: true });
  return { success: res.ownerSent, error: res.error };
}
