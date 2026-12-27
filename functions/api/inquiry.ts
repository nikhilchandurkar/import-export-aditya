import { WorkerMailer } from "worker-mailer";

interface SmtpEnv {
  SMTP_BREVO_API_KEY?: string;
  BREVO_API_KEY?: string;
  SMTP_HOST?: string;
  SMTP_PORT?: string;
  SMTP_SECURE?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
  SMTP_FROM_NAME?: string;
  SMTP_FROM_EMAIL?: string;
  INQUIRY_TO_EMAIL?: string;
}

function getBrevoApiKey(env: SmtpEnv): string {
  const pass = (env.SMTP_PASS || "").trim();
  return (
    env.SMTP_BREVO_API_KEY ||
    env.BREVO_API_KEY ||
    (pass.startsWith("xkeysib-") ? pass : "")
  ).trim();
}

interface MailMessage {
  from: { name: string; email: string };
  to: string[];
  reply: { name: string; email: string };
  subject: string;
  text: string;
  html: string;
}

/**
 * Dispatches transactional mail via Brevo's HTTPS API when a Brevo API key
 * (`SMTP_BREVO_API_KEY`, `BREVO_API_KEY`, or `xkeysib-...`) is present, falling back to SMTP.
 */
async function sendMail(env: SmtpEnv, message: MailMessage): Promise<void> {
  const pass = (env.SMTP_PASS || "").trim();
  const brevoApiKey = getBrevoApiKey(env);

  if (brevoApiKey) {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": brevoApiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: message.from,
        to: message.to.map((addr) => ({ email: addr })),
        replyTo: message.reply,
        subject: message.subject,
        textContent: message.text,
        htmlContent: message.html,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      throw new Error(`Brevo API ${res.status}: ${detail}`);
    }
    return;
  }

  const host = (env.SMTP_HOST || "").trim();
  const user = (env.SMTP_USER || "").trim();
  const port = Number((env.SMTP_PORT || "465").trim());
  const isSecurePort = port === 465 || (env.SMTP_SECURE || "").trim() === "true";

  await WorkerMailer.send(
    {
      host,
      port,
      secure: isSecurePort,
      startTls: !isSecurePort,
      credentials: { username: user, password: pass },
      authType: ["plain", "login"],
    },
    message
  );
}

interface InquiryPayload {
  referenceId?: string;
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  destinationPort?: string;
  commodity?: string;
  quantityMt?: string;
  incoterm?: string;
  notes?: string;
  website?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const onRequestPost = async (context: {
  request: Request;
  env: SmtpEnv;
}): Promise<Response> => {
  const { request, env } = context;

  let payload: InquiryPayload;
  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  // Silently ignore automated bot submissions filling the hidden honeypot
  if (payload.website && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true, sent: false, filtered: true }, 200);
  }

  const contactName = (payload.contactName || "").trim();
  const email = (payload.email || "").trim();
  const commodity = (payload.commodity || "General Enquiry").trim();

  if (!contactName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(
      { ok: false, error: "Valid name and business email are required." },
      400
    );
  }

  const host = (env.SMTP_HOST || "").trim();
  const user = (env.SMTP_USER || "").trim();
  const pass = (env.SMTP_PASS || "").trim();
  const hasBrevoApi = Boolean(getBrevoApiKey(env));

  if (!hasBrevoApi && (!host || !user || !pass)) {
    return jsonResponse(
      {
        ok: false,
        configured: false,
        error: "SMTP or Brevo API credentials are not configured yet.",
      },
      503
    );
  }

  const fromEmail = (env.SMTP_FROM_EMAIL || user || "info@ashainfinityglobal.com").trim();
  const fromName = (env.SMTP_FROM_NAME || "Asha Infinity Global").trim();
  const toList = (env.INQUIRY_TO_EMAIL || "info@ashainfinityglobal.com")
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  const referenceId = (payload.referenceId || `AIG-${Date.now().toString(36).toUpperCase()}`).trim();
  const companyName = (payload.companyName || "Direct Enquiry").trim();
  const phone = (payload.phone || "Not provided").trim();
  const destinationPort = (payload.destinationPort || "Not specified").trim();
  const quantityMt = (payload.quantityMt || "Not specified").trim();
  const incoterm = (payload.incoterm || "CIF").trim();
  const notes = (payload.notes || "None").trim();

  const textBody = [
    `New Trade Quotation Enquiry — ${referenceId}`,
    `----------------------------------------`,
    `Product / Service : ${commodity}`,
    `Name              : ${contactName}`,
    `Company           : ${companyName}`,
    `Email             : ${email}`,
    `Phone / WhatsApp  : ${phone}`,
    `Quantity          : ${quantityMt}`,
    `Incoterm          : ${incoterm}`,
    `Destination       : ${destinationPort}`,
    `Notes             : ${notes}`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;color:#17232D;max-width:600px;margin:0 auto;border:1px solid #E1E6EA;border-radius:8px;overflow:hidden;">
      <div style="background:#081E32;color:#FFFFFF;padding:18px 24px;">
        <p style="margin:0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#B8924A;">Asha Infinity Global · RFQ</p>
        <h2 style="margin:6px 0 0;font-size:18px;">New Trade Enquiry (${escapeHtml(referenceId)})</h2>
      </div>
      <div style="padding:20px 24px;background:#FFFFFF;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <tr><td style="padding:8px 0;color:#586675;width:140px;"><strong>Product / Service</strong></td><td style="padding:8px 0;">${escapeHtml(commodity)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Name</strong></td><td style="padding:8px 0;">${escapeHtml(contactName)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Company</strong></td><td style="padding:8px 0;">${escapeHtml(companyName)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Email</strong></td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Phone / WhatsApp</strong></td><td style="padding:8px 0;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Quantity</strong></td><td style="padding:8px 0;">${escapeHtml(quantityMt)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Incoterm</strong></td><td style="padding:8px 0;">${escapeHtml(incoterm)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Destination</strong></td><td style="padding:8px 0;">${escapeHtml(destinationPort)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;vertical-align:top;"><strong>Notes</strong></td><td style="padding:8px 0;">${escapeHtml(notes)}</td></tr>
        </table>
      </div>
    </div>
  `;

  try {
    await sendMail(env, {
      from: { name: fromName, email: fromEmail },
      to: toList,
      reply: { name: contactName, email },
      subject: `[${referenceId}] New Trade Enquiry: ${commodity}`,
      text: textBody,
      html: htmlBody,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Email delivery failed";
    return jsonResponse(
      {
        ok: false,
        configured: true,
        error: `Email send failed: ${message}`,
      },
      502
    );
  }

  // Send non-blocking confirmation receipt to the buyer after desk dispatch succeeds
  let buyerReceiptSent = false;
  const buyerTextBody = [
    `Dear ${contactName},`,
    ``,
    `Thank you for contacting Asha Infinity Global. We have received your quotation enquiry and our Nagpur trade desk is reviewing your requirements.`,
    ``,
    `Reference ID      : ${referenceId}`,
    `Product / Service : ${commodity}`,
    `Quantity          : ${quantityMt}`,
    `Incoterm          : ${incoterm}`,
    `Destination       : ${destinationPort}`,
    ``,
    `For urgent coordination, reach us directly:`,
    `Phone / WhatsApp  : +91 7769960473 / +91 7666121956`,
    `Email             : info@ashainfinityglobal.com`,
    `Website           : https://www.ashainfinityglobal.com`,
    ``,
    `Best regards,`,
    `Asha Infinity Global`,
    `Nagpur, Maharashtra, India`,
  ].join("\n");

  const buyerHtmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;color:#17232D;max-width:600px;margin:0 auto;border:1px solid #E1E6EA;border-radius:8px;overflow:hidden;">
      <div style="background:#081E32;color:#FFFFFF;padding:18px 24px;">
        <p style="margin:0;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#B8924A;">Asha Infinity Global · Enquiry Confirmation</p>
        <h2 style="margin:6px 0 0;font-size:18px;">We Received Your Enquiry (${escapeHtml(referenceId)})</h2>
      </div>
      <div style="padding:20px 24px;background:#FFFFFF;font-size:13px;line-height:1.6;">
        <p style="margin-top:0;">Dear ${escapeHtml(contactName)},</p>
        <p>Thank you for reaching out to <strong>Asha Infinity Global</strong>. Your trade quotation request has been received by our Nagpur desk.</p>
        <table style="width:100%;border-collapse:collapse;font-size:13px;margin:16px 0;border-top:1px solid #E1E6EA;border-bottom:1px solid #E1E6EA;">
          <tr><td style="padding:8px 0;color:#586675;width:140px;"><strong>Reference ID</strong></td><td style="padding:8px 0;">${escapeHtml(referenceId)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Product / Service</strong></td><td style="padding:8px 0;">${escapeHtml(commodity)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Quantity</strong></td><td style="padding:8px 0;">${escapeHtml(quantityMt)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Incoterm</strong></td><td style="padding:8px 0;">${escapeHtml(incoterm)}</td></tr>
          <tr><td style="padding:8px 0;color:#586675;"><strong>Destination</strong></td><td style="padding:8px 0;">${escapeHtml(destinationPort)}</td></tr>
        </table>
        <p style="margin-bottom:0;color:#586675;">Direct Office Desk: +91 7769960473 · +91 7666121956 · <a href="mailto:info@ashainfinityglobal.com">info@ashainfinityglobal.com</a></p>
      </div>
    </div>
  `;

  try {
    await sendMail(env, {
      from: { name: fromName, email: fromEmail },
      to: [email],
      reply: { name: fromName, email: "info@ashainfinityglobal.com" },
      subject: `[${referenceId}] Enquiry Confirmation — Asha Infinity Global`,
      text: buyerTextBody,
      html: buyerHtmlBody,
    });
    buyerReceiptSent = true;
  } catch {
    buyerReceiptSent = false;
  }

  return jsonResponse({ ok: true, sent: true, buyerReceiptSent, referenceId }, 200);
};
