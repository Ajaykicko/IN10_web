"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { buildWhatsAppNotificationUrl } from "@/lib/notifications/build-whatsapp-url";
import { notifyTeam } from "@/lib/notifications/notify-team";
import {
  applicationSchema,
  validateResumeFile,
} from "@/lib/validations/forms";

export type ActionResult = {
  success: boolean;
  message: string;
  error?: string;
  whatsappUrl?: string;
};

export async function submitApplication(
  formData: FormData
): Promise<ActionResult> {
  try {
    const raw = {
      full_name: formData.get("full_name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      date_of_birth: formData.get("date_of_birth"),
      gender: formData.get("gender"),
      education: formData.get("education"),
      college_name: formData.get("college_name"),
      course: formData.get("course"),
      graduation_year: formData.get("graduation_year"),
      destination: formData.get("destination"),
      program: formData.get("program"),
      passport_status: formData.get("passport_status"),
      duration: formData.get("duration"),
      message: formData.get("message") || "",
      consent: formData.get("consent") === "true",
    };

    const parsed = applicationSchema.safeParse(raw);
    if (!parsed.success) {
      return {
        success: false,
        message: "Please check your form and try again.",
        error: parsed.error.errors[0]?.message,
      };
    }

    const resume = formData.get("resume") as File | null;
    const fileError = validateResumeFile(resume);
    if (fileError) {
      return { success: false, message: fileError };
    }

    let resumeUrl: string | null = null;

    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      const supabase = createAdminClient();

      if (resume) {
        const ext = resume.name.split(".").pop();
        const fileName = `${Date.now()}-${parsed.data.full_name.replace(/\s+/g, "-").toLowerCase()}.${ext}`;
        const buffer = Buffer.from(await resume.arrayBuffer());

        const { error: uploadError } = await supabase.storage
          .from("applications")
          .upload(fileName, buffer, { contentType: resume.type, upsert: false });

        if (!uploadError) {
          resumeUrl = fileName;
        }
      }

      void supabase.from("applications").insert({
        ...parsed.data,
        resume_url: resumeUrl,
        status: "New",
      });
    }

    const payload = {
      subject: "New Application – IN10 INTERN",
      replyTo: parsed.data.email,
      fields: {
        "Full Name": parsed.data.full_name,
        "Email Address": parsed.data.email,
        "Phone Number": parsed.data.phone,
        "Date of Birth": parsed.data.date_of_birth,
        Gender: parsed.data.gender,
        Education: parsed.data.education,
        "College Name": parsed.data.college_name,
        Course: parsed.data.course,
        "Graduation Year": parsed.data.graduation_year,
        Destination: parsed.data.destination,
        Program: parsed.data.program,
        "Passport Status": parsed.data.passport_status,
        Duration: parsed.data.duration,
        Message: parsed.data.message?.trim() || "—",
        Resume: resume
          ? resumeUrl
            ? "Uploaded to IN10"
            : "Please attach resume in WhatsApp chat"
          : "—",
      },
    };

    void notifyTeam(payload);

    return {
      success: true,
      message:
        "WhatsApp will open — please tap Send and attach your resume if prompted.",
      whatsappUrl: buildWhatsAppNotificationUrl(payload),
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
