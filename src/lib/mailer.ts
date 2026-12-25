import nodemailer from "nodemailer";

export interface InquiryEmailPayload {
  referenceId: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  destinationPort: string;
  commodity: string;
  quantityMt: string;
  incoterm: string;
  notes: string;
}

export async function sendInquiryNotification(
  payload: InquiryEmailPayload
): Promise<{ sent: boolean; skipped?: boolean; error?: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const notifyTo =
    process.env.INQUIRY_NOTIFY_EMAIL?.trim() || "info@ashainfinityglobal.com";
  const fromAddr = process.env.SMTP_FROM?.trim() || user || notifyTo;

  if (!host || !user || !pass) {
    return { sent: false, skipped: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number.isFinite(port) ? port : 587,
      secure: process.env.SMTP_SECURE === "true" || port === 465,
      auth: { user, pass },
    });

    const subject = `[${payload.referenceId}] New Export Enquiry: ${payload.commodity}`;
    const text = [
      `New B2B Enquiry received on Asha Infinity Global`,
      `Reference ID: ${payload.referenceId}`,
      `Contact Name: ${payload.contactName}`,
      `Company: ${payload.companyName}`,
      `Email: ${payload.email}`,
      `Phone / WhatsApp: ${payload.phone || "Not specified"}`,
      `Product / Mix: ${payload.commodity}`,
      `Quantity / Load: ${payload.quantityMt}`,
      `Incoterm: ${payload.incoterm}`,
      `Destination Port: ${payload.destinationPort}`,
      `Notes: ${payload.notes || "None"}`,
    ].join("\n");

    await transporter.sendMail({
      from: `"Asha Infinity Global Web" <${fromAddr}>`,
      to: notifyTo,
      replyTo: payload.email,
      subject,
      text,
    });

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "SMTP send error",
    };
  }
}
