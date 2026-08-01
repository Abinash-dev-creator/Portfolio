import { Award, Mail, FileText, Presentation, Puzzle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { LinkedinIcon } from "@/components/ui/BrandIcons";

const BENEFITS = [
  {
    icon: Award,
    title: "Professional Recognition",
    body: "Named as a partner on this site, scoped to your package tier.",
  },
  {
    icon: Mail,
    title: "Updates During the Journey",
    body: "Periodic, concise updates — not noise — as the program progresses.",
  },
  {
    icon: FileText,
    title: "Post-Program Report",
    body: "A structured writeup of what was learned, built, and observed in China.",
  },
  {
    icon: Presentation,
    title: "Knowledge-Sharing Session",
    body: "A session to walk higher-tier partners through the experience directly.",
  },
  {
    icon: LinkedinIcon,
    title: "LinkedIn Appreciation",
    body: "Public acknowledgement of your partnership, visible to your own network.",
  },
  {
    icon: Puzzle,
    title: "Project Acknowledgements",
    body: "Credit in future engineering work where your support directly contributed.",
  },
];

export function PartnerBenefits() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="What Partners Receive"
          title="This is a two-way relationship, not a one-time transaction."
          description="No unrealistic promises — just clear, deliverable recognition and engagement."
        />

        <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit) => (
            <RevealItem key={benefit.title}>
              <GlassCard className="h-full p-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent-soft">
                  <benefit.icon size={18} />
                </div>
                <h3 className="mt-5 font-semibold tracking-tight">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {benefit.body}
                </p>
              </GlassCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
