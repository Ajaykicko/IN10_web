"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { GradientButton } from "@/components/ui/gradient-button";
import { submitApplication } from "@/lib/actions/submit-application";
import {
  applicationSchema,
  type ApplicationFormData,
} from "@/lib/validations/forms";
import { destinations } from "@/data/destinations";
import { programs } from "@/data/programs";
import { openWhatsApp } from "@/lib/utils/open-whatsapp";

export function ApplicationForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { consent: undefined },
  });

  const consent = watch("consent");

  const onSubmit = async (data: ApplicationFormData) => {
    setStatus("loading");
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key !== "consent") formData.append(key, String(value ?? ""));
    });
    formData.append("consent", String(data.consent));
    if (resumeFile) formData.append("resume", resumeFile);

    const result = await submitApplication(formData);
    if (result.success) {
      setStatus("success");
      setMessage(result.message);
      reset();
      setResumeFile(null);
      openWhatsApp(result.whatsappUrl);
    } else {
      setStatus("error");
      setMessage(result.message);
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-green-600" />
        <h3 className="mt-4 text-xl font-semibold text-green-800">
          Application Submitted!
        </h3>
        <p className="mt-2 text-green-700">{message}</p>
        <GradientButton
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Submit Another Application
        </GradientButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {status === "error" && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="size-5 shrink-0" />
          <p className="text-sm">{message}</p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="full_name">Full Name *</Label>
          <Input id="full_name" {...register("full_name")} className="mt-1.5" />
          {errors.full_name && <p className="mt-1 text-sm text-red-600">{errors.full_name.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email Address *</Label>
          <Input id="email" type="email" {...register("email")} className="mt-1.5" />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" {...register("phone")} className="mt-1.5" />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
        </div>
        <div>
          <Label htmlFor="date_of_birth">Date of Birth *</Label>
          <Input id="date_of_birth" type="date" {...register("date_of_birth")} className="mt-1.5" />
          {errors.date_of_birth && <p className="mt-1 text-sm text-red-600">{errors.date_of_birth.message}</p>}
        </div>
        <div>
          <Label htmlFor="gender">Gender *</Label>
          <select id="gender" {...register("gender")} className="mt-1.5 flex h-9 w-full rounded-lg border border-border bg-card px-3 text-sm">
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>}
        </div>
        <div>
          <Label htmlFor="education">Current Education *</Label>
          <Input id="education" {...register("education")} className="mt-1.5" placeholder="e.g. BHM 2nd Year" />
          {errors.education && <p className="mt-1 text-sm text-red-600">{errors.education.message}</p>}
        </div>
        <div>
          <Label htmlFor="college_name">College Name *</Label>
          <Input id="college_name" {...register("college_name")} className="mt-1.5" />
          {errors.college_name && <p className="mt-1 text-sm text-red-600">{errors.college_name.message}</p>}
        </div>
        <div>
          <Label htmlFor="course">Course *</Label>
          <Input id="course" {...register("course")} className="mt-1.5" />
          {errors.course && <p className="mt-1 text-sm text-red-600">{errors.course.message}</p>}
        </div>
        <div>
          <Label htmlFor="graduation_year">Graduation Year *</Label>
          <Input id="graduation_year" {...register("graduation_year")} className="mt-1.5" placeholder="2026" />
          {errors.graduation_year && <p className="mt-1 text-sm text-red-600">{errors.graduation_year.message}</p>}
        </div>
        <div>
          <Label htmlFor="destination">Preferred Destination *</Label>
          <select id="destination" {...register("destination")} className="mt-1.5 flex h-9 w-full rounded-lg border border-border bg-card px-3 text-sm">
            <option value="">Select destination</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.name}>{d.name}</option>
            ))}
          </select>
          {errors.destination && <p className="mt-1 text-sm text-red-600">{errors.destination.message}</p>}
        </div>
        <div>
          <Label htmlFor="program">Preferred Program *</Label>
          <select id="program" {...register("program")} className="mt-1.5 flex h-9 w-full rounded-lg border border-border bg-card px-3 text-sm">
            <option value="">Select program</option>
            {programs.map((p) => (
              <option key={p.slug} value={p.title}>{p.title}</option>
            ))}
          </select>
          {errors.program && <p className="mt-1 text-sm text-red-600">{errors.program.message}</p>}
        </div>
        <div>
          <Label htmlFor="passport_status">Passport Status *</Label>
          <select id="passport_status" {...register("passport_status")} className="mt-1.5 flex h-9 w-full rounded-lg border border-border bg-card px-3 text-sm">
            <option value="">Select status</option>
            <option value="valid">Valid Passport</option>
            <option value="applied">Applied for Passport</option>
            <option value="none">No Passport Yet</option>
          </select>
          {errors.passport_status && <p className="mt-1 text-sm text-red-600">{errors.passport_status.message}</p>}
        </div>
        <div>
          <Label htmlFor="duration">Preferred Duration *</Label>
          <select id="duration" {...register("duration")} className="mt-1.5 flex h-9 w-full rounded-lg border border-border bg-card px-3 text-sm">
            <option value="">Select duration</option>
            <option value="3-months">3 Months</option>
            <option value="6-months">6 Months</option>
          </select>
          {errors.duration && <p className="mt-1 text-sm text-red-600">{errors.duration.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="resume">Resume Upload * (PDF, DOC, DOCX — max 5MB)</Label>
        <Input
          id="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          className="mt-1.5"
          onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
        />
      </div>

      <div>
        <Label htmlFor="message">Additional Message</Label>
        <Textarea id="message" {...register("message")} className="mt-1.5" rows={4} />
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="consent"
          checked={consent === true}
          onCheckedChange={(checked) => setValue("consent", checked === true ? true : (undefined as unknown as true), { shouldValidate: true })}
        />
        <Label htmlFor="consent" className="text-sm leading-relaxed text-muted">
          I agree to be contacted by the IN10 team regarding my application.
        </Label>
      </div>
      {errors.consent && <p className="text-sm text-red-600">{errors.consent.message}</p>}

      <GradientButton type="submit" size="lg" disabled={status === "loading"} className="w-full md:w-auto">
        {status === "loading" ? (
          <><Loader2 className="mr-2 size-4 animate-spin" /> Submitting...</>
        ) : (
          "Submit Application"
        )}
      </GradientButton>
    </form>
  );
}
