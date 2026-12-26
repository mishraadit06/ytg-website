import { Resend } from "resend";
import type { EnquiryInput } from "./validation";

export interface EmailNotificationResult {
  sent: boolean;
  error?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendEnquiryNotification(
  enquiryId: string,
  data: EnquiryInput
): Promise<EmailNotificationResult> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY || process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_NOTIFICATION_EMAIL || "yourtaxguide9@gmail.com";
  const fromEmail = process.env.EMAIL_FROM || "Your Tax Guide <onboarding@resend.dev>";

  if (!apiKey) {
    return {
      sent: false,
      error: "EMAIL_PROVIDER_API_KEY is not configured.",
    };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: data.email,
      subject: `New Enquiry: ${data.serviceRequired} — ${data.fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
          <h2 style="color: #082F66; margin-bottom: 8px;">New Client Enquiry — Your Tax Guide</h2>
          <p style="margin-top: 0; color: #475569;">Enquiry ID: <strong>${escapeHtml(enquiryId)}</strong></p>
          <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
            <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><strong>Name</strong></td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.fullName)}</td></tr>
            <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><strong>Mobile</strong></td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.mobile)}</td></tr>
            <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><strong>Email</strong></td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.email)}</td></tr>
            <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><strong>Service</strong></td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.serviceRequired)}</td></tr>
            <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><strong>Entity Type</strong></td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.entityType || "Not specified")}</td></tr>
            <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><strong>Preferred Contact</strong></td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.preferredContactMethod || "Not specified")}</td></tr>
            <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><strong>Source Page</strong></td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(data.sourcePage || "/contact/")}</td></tr>
          </table>
          <h3 style="color: #082F66; margin-top: 16px;">Requirement Summary</h3>
          <p style="background: #f8fafc; padding: 12px; border-radius: 6px; border: 1px solid #e2e8f0;">
            ${escapeHtml(data.requirementSummary).replace(/\n/g, "<br/>")}
          </p>
        </div>
      `,
    });

    if (error) {
      return { sent: false, error: error.message };
    }

    // Optional customer acknowledgement only after explicit consent and opt-in env flag
    if (
      process.env.SEND_CUSTOMER_ACKNOWLEDGEMENT === "true" &&
      data.consentAccepted
    ) {
      await resend.emails.send({
        from: fromEmail,
        to: [data.email],
        subject: "We received your enquiry — Your Tax Guide",
        html: `
          <div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6;">
            <h2 style="color: #082F66;">Thank you for contacting Your Tax Guide</h2>
            <p>Dear ${escapeHtml(data.fullName)},</p>
            <p>We have received your enquiry regarding <strong>${escapeHtml(data.serviceRequired)}</strong>.</p>
            <p>Our team will review your requirement and reach out via your preferred contact method to discuss next steps.</p>
            <p style="color: #475569; font-size: 13px;">Note: Please do not reply with sensitive documents such as PAN, Aadhaar, or bank statements unless a secure sharing method has been arranged with our team.</p>
            <p>Regards,<br/><strong>Your Tax Guide</strong><br/>Agra, Uttar Pradesh, India</p>
          </div>
        `,
      });
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Unknown email error",
    };
  }
}
