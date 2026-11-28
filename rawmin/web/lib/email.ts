import type { Inquiry } from "./inquiries";

export async function sendInquiryNotification(inquiry: Inquiry): Promise<{ success: boolean; error?: string }> {
  const toEmail = process.env.NOTIFICATION_EMAIL || "info@rawminskinology.com";
  const fromEmail = process.env.EMAIL_FROM || process.env.FROM_EMAIL || `"RAWMIN Skinology Leads" <leads@rawminskinology.com>`;

  const subject = `[New Website Lead] ${inquiry.company || inquiry.name}: ${inquiry.category || "Cosmetics Inquiry"}`;

  const textContent = `
New B2B Formulation / Manufacturing Inquiry Received

Reference ID: #${inquiry.id}
Date: ${new Date(inquiry.createdAt).toLocaleString("en-IN")}

CLIENT DETAILS:
- Full Name: ${inquiry.name}
- Brand / Company: ${inquiry.company}
- Email: ${inquiry.email}
- Phone: ${inquiry.phone}
- Destination Market / Country: ${inquiry.country || "India"}

PROJECT SCOPE:
- Category: ${inquiry.category || "Not specified"}
- Engagement Model: ${inquiry.lookingFor || "Custom Formulation"}
- Estimated Quantity / MOQ: ${inquiry.quantity || "Not specified"}

FORMULATION REQUIREMENTS / MESSAGE:
${inquiry.message}

---
Manage and export this lead in the Admin Console:
https://rawminskinology.com/admin
  `.trim();

  const htmlContent = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e7e5e4; border-radius: 16px; overflow: hidden;">
  <div style="background-color: #121614; padding: 28px 24px; text-align: center;">
    <h1 style="color: #FBF9F5; margin: 0; font-size: 20px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase;">
      RAWMIN SKINOLOGY
    </h1>
    <p style="color: #B5D7D4; margin: 6px 0 0; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">
      New Website Formulation Lead
    </p>
  </div>

  <div style="padding: 28px 24px;">
    <div style="background-color: #FAF8F5; border: 1px solid #e7e5e4; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
      <p style="margin: 0 0 6px; font-size: 11px; text-transform: uppercase; color: #B89A60; font-weight: 600;">Reference Lead ID</p>
      <code style="font-size: 13px; color: #121614; font-weight: 600;">#${inquiry.id}</code>
      <p style="margin: 6px 0 0; font-size: 11px; color: #78716c;">${new Date(inquiry.createdAt).toLocaleString("en-IN")}</p>
    </div>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
      <tr>
        <td style="padding: 8px 0; color: #78716c; width: 40%; font-weight: 500;">Contact Name</td>
        <td style="padding: 8px 0; color: #121614; font-weight: 600;">${inquiry.name}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #78716c; font-weight: 500;">Brand / Company</td>
        <td style="padding: 8px 0; color: #121614; font-weight: 600;">${inquiry.company}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #78716c; font-weight: 500;">Corporate Email</td>
        <td style="padding: 8px 0;"><a href="mailto:${inquiry.email}" style="color: #197D89; text-decoration: underline;">${inquiry.email}</a></td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #78716c; font-weight: 500;">Phone / WhatsApp</td>
        <td style="padding: 8px 0;"><a href="tel:${inquiry.phone}" style="color: #121614; text-decoration: none;">${inquiry.phone}</a></td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #78716c; font-weight: 500;">Product Category</td>
        <td style="padding: 8px 0; color: #121614;">${inquiry.category || "Not specified"}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #78716c; font-weight: 500;">Engagement Model</td>
        <td style="padding: 8px 0; color: #197D89; font-weight: 600;">${inquiry.lookingFor || "Custom Formulation"}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #78716c; font-weight: 500;">Batch Scale / MOQ</td>
        <td style="padding: 8px 0; color: #121614;">${inquiry.quantity || "Not specified"}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #78716c; font-weight: 500;">Destination Market</td>
        <td style="padding: 8px 0; color: #121614;">${inquiry.country || "India"}</td>
      </tr>
    </table>

    <div style="margin-bottom: 24px;">
      <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; color: #78716c; font-weight: 600;">
        Formulation Brief / Requirements:
      </p>
      <div style="background-color: #FAF8F5; border: 1px solid #e7e5e4; border-radius: 12px; padding: 16px; font-size: 14px; line-height: 1.6; color: #121614; white-space: pre-wrap;">
${inquiry.message}
      </div>
    </div>

    <div style="text-align: center; padding-top: 12px;">
      <a href="mailto:${inquiry.email}?subject=Regarding your RAWMIN SKINOLOGY formulation inquiry" style="display: inline-block; background-color: #197D89; color: #ffffff; padding: 12px 28px; border-radius: 9999px; text-decoration: none; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">
        Reply to Client Now
      </a>
    </div>
  </div>

  <div style="background-color: #fafaf9; border-top: 1px solid #e7e5e4; padding: 16px 24px; text-align: center; font-size: 11px; color: #a8a29e;">
    RAWMIN SKINOLOGY PRIVATE LIMITED • Plot No. 2, Site No. 2, 14/3, Sector-31, Mathura Road, Faridabad, Haryana, India – 121003
  </div>
</div>
  `.trim();

  // 1. Primary: Resend HTTP REST API (Cloudflare Workers & Serverless Native)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: inquiry.email,
          subject,
          text: textContent,
          html: htmlContent,
        }),
      });

      if (res.ok) {
        console.log(`[EMAIL SERVICE - RESEND] Notification successfully sent to ${toEmail} for lead #${inquiry.id}`);
        return { success: true };
      } else {
        const errData = (await res.json().catch(() => ({}))) as Record<string, unknown>;
        const errMsg = String(errData.message || `Resend HTTP error ${res.status}`);
        console.error(`[EMAIL SERVICE - RESEND ERROR]`, errMsg);
        return { success: false, error: errMsg };
      }
    } catch (fetchErr: unknown) {
      const errorMsg = fetchErr instanceof Error ? fetchErr.message : String(fetchErr);
      console.error(`[EMAIL SERVICE - RESEND FETCH ERROR]`, errorMsg);
      return { success: false, error: errorMsg };
    }
  }

  // 2. Fallback: Nodemailer SMTP Transport (Supported in Node.js runtime if credentials provided)
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  if (host && user && pass) {
    try {
      // Dynamic import to prevent bundling nodemailer in pure edge environments
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        subject,
        text: textContent,
        html: htmlContent,
        replyTo: inquiry.email,
      });

      console.log(`[EMAIL SERVICE - SMTP] Notification successfully sent to ${toEmail} for lead #${inquiry.id}`);
      return { success: true };
    } catch (smtpErr: unknown) {
      const errorMsg = smtpErr instanceof Error ? smtpErr.message : String(smtpErr);
      console.error(`[EMAIL SERVICE - SMTP ERROR] Failed to send via SMTP:`, errorMsg);
      return { success: false, error: errorMsg };
    }
  }

  // 3. Informational Diagnostic: No email credentials configured
  const msg = `[EMAIL SERVICE] Neither RESEND_API_KEY nor SMTP credentials configured. Lead #${inquiry.id} safely preserved in database. Configure RESEND_API_KEY and EMAIL_FROM in Cloudflare dashboard / environment.`;
  console.log(msg);
  return { success: false, error: "Email credentials not configured" };
}
