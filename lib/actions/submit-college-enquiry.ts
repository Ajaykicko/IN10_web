"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { buildWhatsAppNotificationUrl } from "@/lib/notifications/build-whatsapp-url";
import { notifyTeam } from "@/lib/notifications/notify-team";
import { collegeEnquirySchema } from "@/lib/validations/forms";
import type { ActionResult } from "@/lib/actions/submit-application";

export async function submitCollegeEnquiry(
  formData: FormData
): Promise<ActionResult> {
  try {
    const raw = {
      college_name: formData.get("college_name"),
      contact_person: formData.get("contact_person"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      city: formData.get("city"),
      student_count: formData.get("student_count"),
      message: formData.get("message") || "",
      consent: formData.get("consent") === "true",
    };

    const parsed = collegeEnquirySchema.safeParse(raw);
    if (!parsed.success) {
      return {
        success: false,
        message: "Please check your form and try again.",
        error: parsed.error.errors[0]?.message,
      };
    }

    const {
      college_name,
      contact_person,
      email,
      phone,
      city,
      student_count,
      message,
    } = parsed.data;

    const payload = {
      subject: "New College Partnership Enquiry – IN10 INTERN",
      replyTo: email,
      fields: {
        "College Name": college_name,
        "Contact Person": contact_person,
        "Email Address": email,
        "Phone Number": phone,
        City: city,
        "Student Count": student_count,
        Message: message?.trim() || "—",
      },
    };

    void notifyTeam(payload);

    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      const supabase = createAdminClient();
      void supabase.from("college_enquiries").insert(parsed.data);
    }

    return {
      success: true,
      message:
        "WhatsApp will open — please tap Send to submit your partnership enquiry.",
      whatsappUrl: buildWhatsAppNotificationUrl(payload),
    };
  } catch {
    return { success: false, message: "Something went wrong. Please try again." };
  }
}
