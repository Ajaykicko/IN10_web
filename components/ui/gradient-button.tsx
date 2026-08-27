import Link from "next/link";
import { cn } from "@/lib/utils";

type GradientButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline";
  size?: "sm" | "default" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function GradientButton({
  href,
  children,
  className,
  variant = "primary",
  size = "default",
  type = "button",
  onClick,
  disabled,
}: GradientButtonProps) {
  const base =
    "font-body inline-flex items-center justify-center rounded-full text-[13px] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";
  const sizes = {
    sm: "h-9 px-5",
    default: "h-[42px] px-6 md:h-[44px]",
    lg: "h-[44px] px-7 md:h-[46px]",
  };
  const variants = {
    primary:
      "gradient-bg text-white shadow-soft hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]",
    outline:
      "border border-accent bg-white text-primary hover:bg-[#fdf4ff]",
  };

  const classes = cn(base, sizes[size], variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
