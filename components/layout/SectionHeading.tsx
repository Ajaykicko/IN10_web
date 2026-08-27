import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
};

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 max-w-2xl md:mb-10",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {badge && (
        <span
          className={cn(
            "font-body mb-3 inline-block rounded-full px-3 py-1 text-[11px] font-semibold md:text-xs",
            light
              ? "bg-white/10 text-white"
              : "bg-[#f7f5ff] text-primary"
          )}
        >
          {badge}
        </span>
      )}
      <h2
        className={cn(
          "text-section-title",
          light ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "font-body mt-3 text-sm font-normal leading-relaxed md:text-[15px]",
            light ? "text-white/75" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
