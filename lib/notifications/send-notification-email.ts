import { siteConfig } from "@/data/site";

type SendResult = { ok: true } | { ok: false; error: string };

export type NotificationPayload = {
  subject: string;
  fields: Record<string, string | undefined>;
  replyTo?: string;
};

function buildEmailHtml(payload: NotificationPayload, submittedAt: string) {
  const bodyRows = Object.entries(payload.fields)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;font-weight:600;color:#374151;border-bottom:1px solid #e5e7eb;">${label}</td><td style="padding:8px 12px;color:#111827;border-bottom:1px solid #e5e7eb;">${value}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <h2 style="color:#7c3aed;margin-bottom:8px;">${payload.subject}</h2>
      <p style="color:#64748b;margin-bottom:24px;">Submitted from the IN10 website.</p>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;">
        ${bodyRows}
        <tr><td style="padding:8px 12px;font-weight:600;color:#374151;border-bottom:1px solid #e5e7eb;">Submitted At</td><td style="padding:8px 12px;color:#111827;border-bottom:1px solid #e5e7eb;">${submittedAt}</td></tr>
      </table>
    </div>
  `;
}

function formatSubmittedAt() {
  return new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
}

export function formatWhatsAppMessage(payload: NotificationPayload): string {
  const lines = [
    `*${payload.subject}*`,
    "",
    ...Object.entries(payload.fields)
      .filter(([, value]) => value !== undefined && value !== "")
      .map(([label, value]) => `*${label}:* ${value}`),
    "",
    `*Submitted At:* ${formatSubmittedAt()}`,
  ];

  return lines.join("\n");
}

export async function sendNotificationEmail(
  payload: NotificationPayload
): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to =
    process.env.ENQUIRY_RECEIVER_EMAIL ??
    process.env.IN10_CONTACT_EMAIL ??
    siteConfig.email;

  if (!apiKey || !to) {
    return { ok: false, error: "Email service not configured" };
  }

  const from =
    process.env.RESEND_FROM_EMAIL ?? "IN10 Enquiries <onboarding@resend.dev>";
  const submittedAt = formatSubmittedAt();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.replyTo,
        subject: payload.subject,
        html: buildEmailHtml(payload, submittedAt),
      }),
    });

    if (!response.ok) {
      return { ok: false, error: "Failed to send email" };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Failed to send email" };
  }
}
