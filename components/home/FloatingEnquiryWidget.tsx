"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { HeroEnquiryForm } from "@/components/home/HeroEnquiryForm";

export function FloatingEnquiryWidget() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      {/* Floating vertical tab */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open enquiry form"
        className="group fixed right-0 top-1/2 z-40 flex w-[52px] -translate-y-1/2 flex-col items-center gap-1.5 rounded-l-[14px] border border-r-0 border-white/25 bg-gradient-to-b from-[#7c3aed] via-[#c026d3] to-[#f97316] py-4 pl-1 pr-1.5 text-white shadow-[0_4px_24px_rgba(124,58,237,0.45),0_0_40px_rgba(236,72,153,0.2)] transition-all duration-300 hover:w-[58px] hover:pr-2 hover:shadow-[0_6px_32px_rgba(124,58,237,0.55),0_0_50px_rgba(249,115,22,0.25)] md:w-[56px] md:hover:w-[62px]"
      >
        <span className="flex size-7 items-center justify-center rounded-lg bg-white/15">
          <Sparkles className="size-3.5" aria-hidden />
        </span>
        <span
          className="font-body text-[10px] font-bold uppercase tracking-[0.18em] [writing-mode:vertical-rl] rotate-180 md:text-[11px]"
        >
          Enquire Now
        </span>
        <MessageCircle className="size-3.5 opacity-80" aria-hidden />
      </button>

      {/* Slide-in panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close enquiry panel backdrop"
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Enquiry form"
              className="fixed right-0 top-0 z-[60] flex h-full w-full max-w-[420px] flex-col border-l border-white/15 bg-[#0c0c12]/75 p-5 shadow-[-8px_0_40px_rgba(0,0,0,0.4)] backdrop-blur-[20px] [-webkit-backdrop-filter:blur(20px)] sm:p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7c3aed] via-[#ec4899] to-[#f97316]"
                aria-hidden
              />
              <HeroEnquiryForm variant="panel" onClose={close} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
