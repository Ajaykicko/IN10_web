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
import { submitCollegeEnquiry } from "@/lib/actions/submit-college-enquiry";
import {
  collegeEnquirySchema,
  type CollegeEnquiryFormData,
} from "@/lib/validations/forms";
import { openWhatsApp } from "@/lib/utils/open-whatsapp";

export function CollegePartnerForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CollegeEnquiryFormData>({
    resolver: zodResolver(collegeEnquirySchema),
  });

  const consent = watch("consent");

  const onSubmit = async (data: CollegeEnquiryFormData) => {
    setStatus("loading");
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key !== "consent") formData.append(key, String(value ?? ""));
    });
    formData.append("consent", String(data.consent));
    const result = await submitCollegeEnquiry(formData);
    if (result.success) {
      setStatus("success");
      setMessage(result.message);
      reset();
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
        <h3 className="mt-4 text-xl font-semibold text-green-800">Enquiry Submitted!</h3>
        <p className="mt-2 text-green-700">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {status === "error" && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle className="size-5 shrink-0" />
          <p className="text-sm">{message}</p>
        </div>
      )}
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="college_name">College Name *</Label>
          <Input id="college_name" {...register("college_name")} className="mt-1.5" />
          {errors.college_name && <p className="mt-1 text-sm text-red-600">{errors.college_name.message}</p>}
        </div>
        <div>
          <Label htmlFor="contact_person">Contact Person *</Label>
          <Input id="contact_person" {...register("contact_person")} className="mt-1.5" />
          {errors.contact_person && <p className="mt-1 text-sm text-red-600">{errors.contact_person.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" {...register("email")} className="mt-1.5" />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" {...register("phone")} className="mt-1.5" />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
        </div>
        <div>
          <Label htmlFor="city">City *</Label>
          <Input id="city" {...register("city")} className="mt-1.5" />
          {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>}
        </div>
        <div>
          <Label htmlFor="student_count">Approx. Student Count *</Label>
          <select id="student_count" {...register("student_count")} className="mt-1.5 flex h-9 w-full rounded-lg border border-border bg-card px-3 text-sm">
            <option value="">Select range</option>
            <option value="50-100">50 – 100</option>
            <option value="100-500">100 – 500</option>
            <option value="500+">500+</option>
          </select>
          {errors.student_count && <p className="mt-1 text-sm text-red-600">{errors.student_count.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" {...register("message")} className="mt-1.5" rows={4} />
      </div>
      <div className="flex items-start gap-3">
        <Checkbox
          id="consent"
          checked={consent === true}
          onCheckedChange={(checked) => setValue("consent", checked === true ? true : (undefined as unknown as true), { shouldValidate: true })}
        />
        <Label htmlFor="consent" className="text-sm text-muted">
          I agree to be contacted by the IN10 team regarding this partnership enquiry.
        </Label>
      </div>
      {errors.consent && <p className="text-sm text-red-600">{errors.consent.message}</p>}
      <GradientButton type="submit" disabled={status === "loading"}>
        {status === "loading" ? <><Loader2 className="mr-2 size-4 animate-spin" /> Submitting...</> : "Request College Partnership"}
      </GradientButton>
    </form>
  );
}
