"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { buildWhatsAppNotificationUrl } from "@/lib/notifications/build-whatsapp-url";
import { notifyTeam } from "@/lib/notifications/notify-team";
import { heroEnquirySchema } from "@/lib/validations/forms";
import type { ActionResult } from "@/lib/actions/submit-application";

const SUCCESS_MESSAGE =
  "Thank you! WhatsApp will open — please tap Send to complete your enquiry.";

const ERROR_MESSAGE = "Something went wrong. Please try again.";

export async function submitHeroEnquiry(
  formData: FormData
): Promise<ActionResult> {
  try {
    const raw = {
      full_name: formData.get("full_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      country: formData.get("country"),
      program: formData.get("program"),
      message: formData.get("message") || undefined,
    };

    const parsed = heroEnquirySchema.safeParse(raw);
    if (!parsed.success) {
      return {
        success: false,
        message: "Please check your form and try again.",
        error: parsed.error.errors[0]?.message,
      };
    }

    const { full_name, email, phone, country, program, message } = parsed.data;

    const payload = {
      subject: "New Enquiry – IN10 INTERN",
      replyTo: email,
      fields: {
        "Full Name": full_name,
        "Email Address": email,
        "Phone Number": phone,
        Country: country,
        Program: program,
        Message: message?.trim() || "—",
      },
    };

    const enquiryMessage = [
      `Program: ${program}`,
      `Country: ${country}`,
      message?.trim() ? `Message: ${message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    void notifyTeam(payload);

    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      const supabase = createAdminClient();
      void supabase.from("contact_messages").insert({
        name: full_name,
        email,
        phone,
        subject: `New Enquiry – IN10 INTERN - ${country} - ${program}`,
        message: enquiryMessage,
      });
    }

    return {
      success: true,
      message: SUCCESS_MESSAGE,
      whatsappUrl: buildWhatsAppNotificationUrl(payload),
    };
  } catch {
    return { success: false, message: ERROR_MESSAGE };
  }
}
