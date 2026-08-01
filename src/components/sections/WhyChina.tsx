import { Cpu, Globe2, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

const REASONS = [
  {
    icon: Cpu,
    title: "Why IoT",
    body: "IoT sits at the intersection of hardware, connectivity, and intelligence — the same intersection where AI SoilBuddy lives. Specializing in it isn't a pivot; it's the deliberate next layer under work already in progress.",
  },
  {
    icon: Globe2,
    title: "Why International Exposure",
    body: "China runs one of the most mature IoT hardware ecosystems in the world — from sensor manufacturing to large-scale deployment. Learning inside that ecosystem, not just reading about it, compresses years of second-hand knowledge into months of direct exposure.",
  },
  {
    icon: Rocket,
    title: "The Compounding Effect",
    body: "Every prior chapter — SIH, AI SoilBuddy, MumbaiHacks — fed the next. This exchange is built to do the same: what's learned in China becomes the foundation for the next engineering project, not a line item on a resume.",
  },
];

export function WhyChina() {
  return (
    <section id="why-china" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Why China"
          title="This isn't a trip. It's a deliberate next step."
          description="Three reasons this specific program, at this specific point in the journey, matters."
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3">
          {REASONS.map((reason) => (
            <RevealItem key={reason.title}>
              <GlassCard className="h-full p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-soft">
                  <reason.icon size={20} />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {reason.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {reason.body}
                </p>
              </GlassCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
