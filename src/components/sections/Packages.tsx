import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { PACKAGES } from "@/lib/data";
import { cn, currency } from "@/lib/utils";

export function Packages() {
  return (
    <section id="partner" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Partnership Packages"
          title="Choose the level of engagement, not just a donation tier."
          description="Every package is priced and scoped honestly — recognition and engagement that scale with contribution, nothing overstated."
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PACKAGES.map((pkg) => (
            <RevealItem key={pkg.id} className="h-full">
              <GlassCard
                className={cn(
                  "flex h-full flex-col p-7",
                  pkg.featured && "border-border-strong ring-1 ring-accent/40"
                )}
              >
                {pkg.featured && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-accent/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-accent-soft">
                    Most Chosen
                  </span>
                )}
                <h3 className="text-lg font-semibold tracking-tight">{pkg.name}</h3>
                <p className="mt-1 text-sm text-ink-secondary">{pkg.tagline}</p>

                <p className="mt-6 font-mono text-3xl font-semibold text-ink-primary">
                  {currency.format(pkg.price)}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {pkg.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent-soft" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-colors",
                    pkg.featured
                      ? "bg-ink-primary text-bg hover:bg-accent-soft"
                      : "glass text-ink-primary hover:border-border-strong"
                  )}
                >
                  Partner at {pkg.name}
                </a>
              </GlassCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
