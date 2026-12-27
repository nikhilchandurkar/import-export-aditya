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

const BRAND_SITE_URL = "https://www.ashainfinityglobal.com";
const BRAND_LOGO_URL = "https://www.ashainfinityglobal.com/icon-192.png";
const BRAND_GSTIN = "27CJFPJ8491N1ZE";
const BRAND_ADDRESS =
  "Plot no 58 E, Kawtha Road, Harsh Kirana Store, New Khasala, Nagpur - 441001, India";
const BRAND_PHONES = "+91 7769960473 · +91 7666121956";
const BRAND_WA_URL = "https://wa.me/917769960473";

interface EmailLayoutOptions {
  badge: string;
  heading: string;
  introHtml: string;
  rows: Array<{ label: string; valueHtml: string }>;
  ctaHtml?: string;
  closingNote?: string;
}

function renderEmailTemplate({
  badge,
  heading,
  introHtml,
  rows,
  ctaHtml = "",
  closingNote = "",
}: EmailLayoutOptions): string {
  const rowsHtml = rows
    .map(
      ({ label, valueHtml }, idx) => `
      <tr style="background:${idx % 2 === 0 ? "#FFFFFF" : "#F7F8F8"};">
        <td style="padding:11px 14px;border-bottom:1px solid #E1E6EA;color:#586675;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.4px;width:155px;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:11px 14px;border-bottom:1px solid #E1E6EA;color:#17232D;font-size:13px;line-height:1.5;vertical-align:top;">${valueHtml}</td>
      </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background-color:#F2F4F7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#17232D;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#F2F4F7;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;background-color:#FFFFFF;border:1px solid #E1E6EA;border-radius:10px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background-color:#081E32;padding:24px 28px;border-bottom:3px solid #B8924A;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td width="52" valign="middle">
                    <img src="${BRAND_LOGO_URL}" alt="Asha Infinity Global" width="44" height="44" style="display:block;width:44px;height:44px;border-radius:50%;border:2px solid #B8924A;background-color:#FFFFFF;object-fit:cover;" />
                  </td>
                  <td style="padding-left:14px;" valign="middle">
                    <p style="margin:0;font-size:16px;font-weight:700;letter-spacing:0.3px;color:#FFFFFF;"><span style="color:#E3564B;">ASHA</span> INFINITY GLOBAL</p>
                    <p style="margin:2px 0 0;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#B8924A;">Global Trading · Nagpur, India</p>
                  </td>
                </tr>
              </table>
              <p style="margin:20px 0 6px;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#B8924A;">${escapeHtml(badge)}</p>
              <h1 style="margin:0;font-size:21px;line-height:1.3;font-weight:700;color:#FFFFFF;">${escapeHtml(heading)}</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:26px 28px;">
              <div style="font-size:14px;line-height:1.65;color:#17232D;margin-bottom:20px;">
                ${introHtml}
              </div>

              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border:1px solid #E1E6EA;border-radius:6px;border-collapse:collapse;overflow:hidden;">
                ${rowsHtml}
              </table>

              ${ctaHtml ? `<div style="margin-top:22px;">${ctaHtml}</div>` : ""}
              ${closingNote ? `<p style="margin:18px 0 0;font-size:12px;line-height:1.6;color:#586675;">${closingNote}</p>` : ""}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F7F8F8;border-top:1px solid #E1E6EA;padding:18px 28px;font-size:11px;line-height:1.6;color:#586675;">
              <p style="margin:0;font-weight:700;color:#081E32;">Asha Infinity Global</p>
              <p style="margin:3px 0 0;">${BRAND_ADDRESS}</p>
              <p style="margin:3px 0 0;">Tel / WhatsApp: ${BRAND_PHONES} · Email: <a href="mailto:info@ashainfinityglobal.com" style="color:#163B56;text-decoration:none;font-weight:600;">info@ashainfinityglobal.com</a></p>
              <p style="margin:3px 0 0;">GSTIN: <strong style="color:#081E32;">${BRAND_GSTIN}</strong> · <a href="${BRAND_SITE_URL}" style="color:#163B56;text-decoration:none;font-weight:600;">www.ashainfinityglobal.com</a></p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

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

  const digitsOnlyPhone = phone.replace(/\D/g, "");
  const replyWaHtml =
    digitsOnlyPhone.length >= 8
      ? `<a href="https://wa.me/${digitsOnlyPhone}" style="display:inline-block;background-color:#15803d;color:#FFFFFF;text-decoration:none;font-size:12px;font-weight:600;padding:10px 18px;border-radius:5px;margin-left:8px;">Message Buyer on WhatsApp</a>`
      : "";

  const htmlBody = renderEmailTemplate({
    badge: `New Trade Enquiry · Ref ${referenceId}`,
    heading: commodity,
    introHtml: `<p style="margin:0;">A new export/trade quotation request has been submitted from <strong>www.ashainfinityglobal.com</strong>.</p>`,
    rows: [
      { label: "Reference ID", valueHtml: `<strong style="color:#081E32;">${escapeHtml(referenceId)}</strong>` },
      { label: "Product / Service", valueHtml: `<strong>${escapeHtml(commodity)}</strong>` },
      { label: "Buyer Name", valueHtml: escapeHtml(contactName) },
      { label: "Company", valueHtml: escapeHtml(companyName) },
      {
        label: "Business Email",
        valueHtml: `<a href="mailto:${escapeHtml(email)}" style="color:#163B56;text-decoration:none;font-weight:600;">${escapeHtml(email)}</a>`,
      },
      { label: "Phone / WhatsApp", valueHtml: escapeHtml(phone) },
      { label: "Quantity", valueHtml: escapeHtml(quantityMt) },
      { label: "Incoterm", valueHtml: escapeHtml(incoterm) },
      { label: "Destination", valueHtml: escapeHtml(destinationPort) },
      { label: "Notes", valueHtml: escapeHtml(notes) },
    ],
    ctaHtml: `<a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(
      `Re: [${referenceId}] Quotation — ${commodity} | Asha Infinity Global`
    )}" style="display:inline-block;background-color:#081E32;color:#FFFFFF;text-decoration:none;font-size:12px;font-weight:600;padding:10px 18px;border-radius:5px;">Reply to Buyer</a>${replyWaHtml}`,
  });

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
      422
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
    ...(notes && notes !== "None" ? [`Notes             : ${notes}`] : []),
    ``,
    `For urgent coordination, reach us directly:`,
    `Phone / WhatsApp  : ${BRAND_PHONES}`,
    `Email             : info@ashainfinityglobal.com`,
    `Website           : ${BRAND_SITE_URL}`,
    ``,
    `Best regards,`,
    `Asha Infinity Global`,
    BRAND_ADDRESS,
  ].join("\n");

  const buyerRows: Array<{ label: string; valueHtml: string }> = [
    { label: "Reference ID", valueHtml: `<strong style="color:#081E32;">${escapeHtml(referenceId)}</strong>` },
    { label: "Product / Service", valueHtml: `<strong>${escapeHtml(commodity)}</strong>` },
    { label: "Quantity", valueHtml: escapeHtml(quantityMt) },
    { label: "Incoterm", valueHtml: escapeHtml(incoterm) },
    { label: "Destination", valueHtml: escapeHtml(destinationPort) },
  ];
  if (notes && notes !== "None") {
    buyerRows.push({ label: "Notes", valueHtml: escapeHtml(notes) });
  }

  const buyerHtmlBody = renderEmailTemplate({
    badge: `Enquiry Confirmation · Ref ${referenceId}`,
    heading: "Thank You — We Received Your Enquiry",
    introHtml: `<p style="margin:0 0 10px;">Dear <strong>${escapeHtml(contactName)}</strong>,</p><p style="margin:0;">Thank you for contacting <strong>Asha Infinity Global</strong>. Our trade desk in Nagpur has received your quotation request and will review product availability, packaging format, and shipping details with you shortly.</p>`,
    rows: buyerRows,
    ctaHtml: `<a href="${BRAND_WA_URL}?text=${encodeURIComponent(
      `Hello Asha Infinity Global, following up on Reference ${referenceId} (${commodity}).`
    )}" style="display:inline-block;background-color:#15803d;color:#FFFFFF;text-decoration:none;font-size:12px;font-weight:600;padding:10px 18px;border-radius:5px;">Chat on WhatsApp</a><a href="${BRAND_SITE_URL}/products" style="display:inline-block;background-color:#081E32;color:#FFFFFF;text-decoration:none;font-size:12px;font-weight:600;padding:10px 18px;border-radius:5px;margin-left:8px;">Browse Product Catalogue</a>`,
    closingNote:
      "Need to update quantities or specifications? Simply reply to this email or quote your Reference ID above.",
  });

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
