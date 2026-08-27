import { processSteps } from "@/data/process";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";

export function ProcessTimeline() {
  return (
    <section className="relative bg-surface-alt py-14 md:py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #6b21ff08 0%, transparent 50%), radial-gradient(circle at 80% 50%, #f9731608 0%, transparent 50%)`,
        }}
        aria-hidden="true"
      />
      <Container className="relative">
        <SectionHeading
          title="Our Simple Process"
          subtitle="7 Easy Steps to Your Dream Internship"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <FadeIn key={step.step} delay={i * 0.06}>
                <div className="group relative rounded-2xl border border-border/80 bg-card p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-[3px] hover:shadow-soft">
                  <div className="mx-auto mb-2.5 flex size-10 items-center justify-center rounded-full bg-surface-alt transition-colors group-hover:bg-primary">
                    <Icon className="size-4 text-primary transition-colors group-hover:text-white" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    Step {step.step}
                  </span>
                  <h3 className="mt-1 text-[14px] font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
