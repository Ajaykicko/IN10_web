"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { buildWhatsAppNotificationUrl } from "@/lib/notifications/build-whatsapp-url";
import { notifyTeam } from "@/lib/notifications/notify-team";
import { contactSchema } from "@/lib/validations/forms";
import type { ActionResult } from "@/lib/actions/submit-application";

export async function submitContact(formData: FormData): Promise<ActionResult> {
  try {
    const raw = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      return {
        success: false,
        message: "Please check your form and try again.",
        error: parsed.error.errors[0]?.message,
      };
    }

    const { name, email, phone, subject, message } = parsed.data;

    const payload = {
      subject: `New Contact Message – ${subject}`,
      replyTo: email,
      fields: {
        Name: name,
        "Email Address": email,
        "Phone Number": phone,
        Subject: subject,
        Message: message,
      },
    };

    void notifyTeam(payload);

    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      const supabase = createAdminClient();
      void supabase.from("contact_messages").insert(parsed.data);
    }

    return {
      success: true,
      message: "WhatsApp will open — please tap Send to send your message.",
      whatsappUrl: buildWhatsAppNotificationUrl(payload),
    };
  } catch {
    return { success: false, message: "Something went wrong. Please try again." };
  }
}
