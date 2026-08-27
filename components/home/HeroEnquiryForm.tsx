"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  User,
  Mail,
  Phone,
  Globe,
  GraduationCap,
  MessageSquare,
  Plane,
  ArrowRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Lock,
  X,
} from "lucide-react";
import { destinations } from "@/data/destinations";
import { programs } from "@/data/programs";
import { submitHeroEnquiry } from "@/lib/actions/submit-hero-enquiry";
import {
  heroEnquirySchema,
  type HeroEnquiryFormData,
} from "@/lib/validations/forms";
import { cn } from "@/lib/utils";
import { openWhatsApp } from "@/lib/utils/open-whatsapp";

type HeroEnquiryFormProps = {
  variant?: "card" | "panel";
  onClose?: () => void;
};

function FieldIcon({ icon: Icon }: { icon: React.ElementType }) {
  return (
    <Icon
      className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-white/55"
      aria-hidden
    />
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="font-body mt-1 text-[10px] leading-tight text-red-300">
      {message}
    </p>
  );
}

export function HeroEnquiryForm({
  variant = "panel",
  onClose,
}: HeroEnquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const idPrefix = variant === "panel" ? "panel" : "hero";

  const fieldClass =
    "font-body h-10 w-full min-w-0 rounded-xl border border-white/25 bg-white/10 pl-9 pr-3 text-[13px] text-white placeholder:text-white/45 backdrop-blur-sm transition-all focus:border-white/40 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#c026d3]/35";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HeroEnquiryFormData>({
    resolver: zodResolver(heroEnquirySchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      country: "",
      program: "",
      message: "",
    },
  });

  const onSubmit = async (data: HeroEnquiryFormData) => {
    setStatus("loading");
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== "") formData.append(key, String(value));
    });

    const result = await submitHeroEnquiry(formData);
    if (result.success) {
      setStatus("success");
      setStatusMessage(result.message);
      reset();
      openWhatsApp(result.whatsappUrl);
    } else {
      setStatus("error");
      setStatusMessage(result.message);
    }
  };

  if (status === "success") {
    return (
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center px-6 text-center">
        <CheckCircle2 className="size-12 text-emerald-400" />
        <h3 className="font-heading mt-4 text-lg font-bold text-white">
          Thank You!
        </h3>
        <p className="font-body mt-2 text-sm leading-relaxed text-white/75">
          {statusMessage}
        </p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="font-body mt-6 rounded-full border border-white/30 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Close
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-full flex-col">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c3aed] via-[#ec4899] to-[#f97316] shadow-[0_4px_14px_rgba(124,58,237,0.35)]">
            <Plane className="size-4 text-white" aria-hidden />
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-white">
              Enquire Now
            </h2>
            <p className="font-body mt-0.5 text-xs text-white/65">
              Let&apos;s help you find the right opportunity.
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close enquiry form"
          >
            <X className="size-5" />
          </button>
        )}
      </div>

      {status === "error" && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-red-200">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <p className="font-body text-xs leading-snug">{statusMessage}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-1 flex-col space-y-3 overflow-y-auto pr-1"
        noValidate
      >
        <div>
          <label htmlFor={`${idPrefix}-full_name`} className="sr-only">
            Full Name
          </label>
          <div className="relative">
            <FieldIcon icon={User} />
            <input
              id={`${idPrefix}-full_name`}
              type="text"
              placeholder="Full Name *"
              className={fieldClass}
              {...register("full_name")}
            />
          </div>
          <FieldError message={errors.full_name?.message} />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="sr-only">
            Email Address
          </label>
          <div className="relative">
            <FieldIcon icon={Mail} />
            <input
              id={`${idPrefix}-email`}
              type="email"
              placeholder="Email Address *"
              className={fieldClass}
              {...register("email")}
            />
          </div>
          <FieldError message={errors.email?.message} />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="sr-only">
            Phone Number
          </label>
          <div className="relative">
            <FieldIcon icon={Phone} />
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              placeholder="Phone Number *"
              className={fieldClass}
              {...register("phone")}
            />
          </div>
          <FieldError message={errors.phone?.message} />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-country`} className="sr-only">
            Select Country
          </label>
          <div className="relative">
            <FieldIcon icon={Globe} />
            <select
              id={`${idPrefix}-country`}
              className={cn(fieldClass, "appearance-none")}
              defaultValue=""
              {...register("country")}
            >
              <option value="" disabled className="bg-[#1e1e2a] text-white">
                Select Country *
              </option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.name} className="bg-[#1e1e2a]">
                  {d.flag} {d.name}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.country?.message} />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-program`} className="sr-only">
            Select Program
          </label>
          <div className="relative">
            <FieldIcon icon={GraduationCap} />
            <select
              id={`${idPrefix}-program`}
              className={cn(fieldClass, "appearance-none")}
              defaultValue=""
              {...register("program")}
            >
              <option value="" disabled className="bg-[#1e1e2a] text-white">
                Select Program *
              </option>
              {programs.map((p) => (
                <option key={p.slug} value={p.title} className="bg-[#1e1e2a]">
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.program?.message} />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-message`} className="sr-only">
            Message
          </label>
          <div className="relative">
            <MessageSquare
              className="pointer-events-none absolute left-2.5 top-3 size-3.5 text-white/55"
              aria-hidden
            />
            <textarea
              id={`${idPrefix}-message`}
              rows={3}
              placeholder="Message (Optional)"
              className="font-body min-h-[72px] w-full resize-none rounded-xl border border-white/25 bg-white/10 py-2.5 pl-9 pr-3 text-[13px] text-white placeholder:text-white/45 backdrop-blur-sm transition-all focus:border-white/40 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#c026d3]/35"
              {...register("message")}
            />
          </div>
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={status === "loading"}
            className="font-body gradient-bg flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-white shadow-[0_4px_20px_rgba(124,58,237,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_6px_24px_rgba(236,72,153,0.4)] active:scale-[0.98] disabled:opacity-60"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Submit Enquiry
                <ArrowRight className="size-4" aria-hidden />
              </>
            )}
          </button>

          <p className="font-body mt-2 flex items-center justify-center gap-1.5 text-center text-[10px] text-white/50">
            <Lock className="size-3 shrink-0 opacity-70" aria-hidden />
            Your information is safe with us.
          </p>
        </div>
      </form>
    </div>
  );
}
