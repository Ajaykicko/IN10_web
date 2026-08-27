"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { GradientButton } from "@/components/ui/gradient-button";
import { submitContact } from "@/lib/actions/submit-contact";
import { contactSchema, type ContactFormData } from "@/lib/validations/forms";
import { openWhatsApp } from "@/lib/utils/open-whatsapp";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => formData.append(key, value));
    const result = await submitContact(formData);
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
        <h3 className="mt-4 text-xl font-semibold text-green-800">Message Sent!</h3>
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
          <Label htmlFor="name">Name *</Label>
          <Input id="name" {...register("name")} className="mt-1.5" />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" {...register("email")} className="mt-1.5" />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="phone">Phone *</Label>
        <Input id="phone" {...register("phone")} className="mt-1.5" />
        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
      </div>
      <div>
        <Label htmlFor="subject">Subject *</Label>
        <Input id="subject" {...register("subject")} className="mt-1.5" />
        {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>}
      </div>
      <div>
        <Label htmlFor="message">Message *</Label>
        <Textarea id="message" {...register("message")} className="mt-1.5" rows={5} />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
      </div>
      <GradientButton type="submit" disabled={status === "loading"}>
        {status === "loading" ? <><Loader2 className="mr-2 size-4 animate-spin" /> Sending...</> : "Send Message"}
      </GradientButton>
    </form>
  );
}
