import type { HeroEnquiryFormData } from "@/lib/validations/forms";
import { notifyTeam } from "@/lib/notifications/notify-team";

type SendResult = { ok: true } | { ok: false; error: string };

export async function sendEnquiryEmail(
  data: HeroEnquiryFormData
): Promise<SendResult> {
  const result = await notifyTeam({
    subject: "New Enquiry – IN10 INTERN",
    replyTo: data.email,
    fields: {
      "Full Name": data.full_name,
      "Email Address": data.email,
      "Phone Number": data.phone,
      Country: data.country,
      Program: data.program,
      Message: data.message?.trim() || "—",
    },
  });

  if (result.emailSent || result.whatsappSent) {
    return { ok: true };
  }

  return { ok: false, error: "Notification service not configured" };
}
