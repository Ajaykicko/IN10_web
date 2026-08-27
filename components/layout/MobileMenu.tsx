"use client";

import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { mainNav } from "@/data/navigation";
import { GradientButton } from "@/components/ui/gradient-button";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="font-body fixed inset-0 z-[60] bg-white lg:hidden"
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex h-16 items-center justify-between border-b border-[#e5e7eb] px-4">
            <Logo onClick={onClose} />
            <button
              type="button"
              onClick={onClose}
              className="flex size-10 items-center justify-center rounded-lg border border-[#e5e7eb]"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#17172a] hover:bg-[#f7f5ff]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={onClose}
              className="rounded-xl px-4 py-3 text-base font-medium text-[#17172a] hover:bg-[#f7f5ff]"
            >
              Contact
            </Link>
          </nav>

          <div className="absolute bottom-8 left-4 right-4">
            <GradientButton href="/apply-now" className="w-full" size="lg" onClick={onClose}>
              Apply Now
            </GradientButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
