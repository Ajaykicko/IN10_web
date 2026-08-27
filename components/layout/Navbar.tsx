"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { GradientButton } from "@/components/ui/gradient-button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Logo } from "@/components/layout/Logo";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#e5e7eb]/80 bg-white shadow-[0_1px_8px_rgba(15,23,42,0.06)]">
        <div className="container-in10 flex h-14 items-center justify-between lg:h-[60px]">
          <Logo />

          <nav
            className="font-body hidden items-center gap-0.5 xl:flex"
            aria-label="Main"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-[#64748b] transition-colors hover:bg-[#fdf4ff] hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="font-body hidden items-center gap-2 lg:flex">
            <Link
              href="/contact"
              className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-[#64748b] transition-colors hover:text-primary"
            >
              Contact
            </Link>
            <GradientButton href="/apply-now" size="sm">
              Apply Now
            </GradientButton>
          </div>

          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-lg border border-[#e5e7eb] text-[#17172a] lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-4" />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
