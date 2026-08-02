import Image from "next/image";
import {
  Award,
  Building2,
  Check,
  CheckCircle2,
  Crown,
  HeartHandshake,
  Medal,
  Rocket,
  ShieldCheck,
  Trophy,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/Reveal";
import { CopyButton } from "@/components/ui/CopyButton";
import { PACKAGES, UPI_ID, UPI_QR_SRC, CONTRIBUTION_USES, BUDGET_COVERED } from "@/lib/data";
import { cn, currency } from "@/lib/utils";

type TierStyle = {
  icon: LucideIcon;
  iconBox: string;
  accentText: string;
  bar: string;
  cardHover: string;
  buttonGlow: string;
};

const TIER_STYLES: Record<string, TierStyle> = {
  supporter: {
    icon: HeartHandshake,
    iconBox: "bg-accent/15 text-accent-soft",
    accentText: "text-accent-soft",
    bar: "from-accent to-accent-soft",
    cardHover: "hover:border-accent/40 hover:shadow-[0_24px_60px_-24px_rgba(110,139,255,0.35)]",
    buttonGlow: "hover:shadow-[0_0_22px_-6px_rgba(110,139,255,0.65)]",
  },
  bronze: {
    icon: Medal,
    iconBox: "bg-[#c98a52]/15 text-[#e0a875]",
    accentText: "text-[#e0a875]",
    bar: "from-[#c98a52] to-[#e0a875]",
    cardHover: "hover:border-[#c98a52]/40 hover:shadow-[0_24px_60px_-24px_rgba(201,138,82,0.35)]",
    buttonGlow: "hover:shadow-[0_0_22px_-6px_rgba(201,138,82,0.65)]",
  },
  silver: {
    icon: Award,
    iconBox: "bg-[#b8c0cc]/15 text-[#d7dee6]",
    accentText: "text-[#d7dee6]",
    bar: "from-[#b8c0cc] to-[#d7dee6]",
    cardHover: "hover:border-[#b8c0cc]/40 hover:shadow-[0_24px_60px_-24px_rgba(184,192,204,0.35)]",
    buttonGlow: "hover:shadow-[0_0_22px_-6px_rgba(184,192,204,0.55)]",
  },
  gold: {
    icon: Trophy,
    iconBox: "bg-[#e6b95c]/15 text-[#f0d18f]",
    accentText: "text-[#f0d18f]",
    bar: "from-[#e6b95c] to-[#f0d18f]",
    cardHover: "hover:border-[#e6b95c]/40 hover:shadow-[0_24px_60px_-24px_rgba(230,185,92,0.4)]",
    buttonGlow: "hover:shadow-[0_0_22px_-6px_rgba(230,185,92,0.65)]",
  },
  platinum: {
    icon: Crown,
    iconBox: "bg-accent-2/15 text-accent-2",
    accentText: "text-accent-2",
    bar: "from-accent-2 to-accent-soft",
    cardHover: "hover:border-accent-2/40 hover:shadow-[0_24px_60px_-24px_rgba(180,139,250,0.4)]",
    buttonGlow: "hover:shadow-[0_0_22px_-6px_rgba(180,139,250,0.65)]",
  },
};

export function Packages() {
  return (
    <section id="partner" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Partnership"
          title="Become a Partner"
          description="Every journey is built with the support of people who believe in growth, innovation, and education. Choose the partnership level that best reflects your support."
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PACKAGES.map((pkg) => {
            const style = TIER_STYLES[pkg.id];
            const Icon = style.icon;
            return (
              <RevealItem key={pkg.id} className="h-full" hover>
                <GlassCard
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden p-7 transition-shadow duration-300",
                    style.cardHover,
                    pkg.featured && "border-border-strong"
                  )}
                >
                  <div className={cn("absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r", style.bar)} />

                  <div className="flex items-center justify-between">
                    <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", style.iconBox)}>
                      <Icon size={20} />
                    </div>
                    {pkg.featured && (
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wide",
                          style.iconBox
                        )}
                      >
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{pkg.name}</h3>
                  <p className="mt-1 text-sm text-ink-secondary">{pkg.tagline}</p>

                  <p className={cn("mt-6 font-mono text-3xl font-semibold", style.accentText)}>
                    {currency.format(pkg.price)}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {pkg.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                        <Check size={16} className={cn("mt-0.5 shrink-0", style.accentText)} />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={cn(
                      "glass mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-center text-sm font-medium text-ink-primary transition-all duration-300 hover:border-border-strong",
                      style.buttonGlow
                    )}
                  >
                    {pkg.cta}
                  </a>
                </GlassCard>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <div className="mt-28">
          <SectionHeading
            eyebrow="Payment"
            title="Complete Your Partnership"
            description="Two simple ways to confirm your support — pick whichever fits."
          />

          <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-2">
            <RevealItem hover>
              <GlassCard className="flex h-full flex-col p-8 transition-shadow duration-300 hover:border-accent/40 hover:shadow-[0_24px_60px_-24px_rgba(110,139,255,0.35)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-soft">
                  <Rocket size={20} />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">Instant Partnership</h3>

                <div className="mt-6 flex flex-col items-center gap-3 self-center">
                  <div className="w-full max-w-[220px] overflow-hidden rounded-2xl bg-white p-3 shadow-[0_20px_45px_-20px_rgba(0,0,0,0.6)]">
                    <Image
                      src={UPI_QR_SRC}
                      alt="UPI payment QR code"
                      width={400}
                      height={400}
                      className="h-auto w-full rounded-lg"
                    />
                  </div>
                  <span className="text-xs text-ink-muted">Scan with any UPI app</span>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
                  <span className="min-w-0 flex-1 truncate font-mono text-sm text-ink-secondary">
                    {UPI_ID || "UPI ID to be added"}
                  </span>
                </div>

                <CopyButton value={UPI_ID} className="mt-4 self-start" />

                <p className="mt-6 flex items-center gap-2 text-xs text-ink-muted">
                  <ShieldCheck size={14} className="shrink-0 text-good" />
                  Secure UPI payment.
                </p>
              </GlassCard>
            </RevealItem>

            <RevealItem hover>
              <GlassCard className="flex h-full flex-col p-8 transition-shadow duration-300 hover:border-accent-2/40 hover:shadow-[0_24px_60px_-24px_rgba(180,139,250,0.4)]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-2/15 text-accent-2">
                  <Building2 size={20} />
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight">
                  Business &amp; Corporate Partnership
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                  Need an invoice or prefer bank transfer? Contact me directly for sponsorship
                  documentation and payment details.
                </p>
                <a
                  href="#contact"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-ink-primary px-6 py-3 text-sm font-medium text-bg transition-all duration-300 hover:bg-accent-soft hover:shadow-[0_0_22px_-6px_rgba(180,139,250,0.65)]"
                >
                  Contact Me
                  <ArrowRight size={16} />
                </a>
              </GlassCard>
            </RevealItem>
          </RevealGroup>
        </div>

        <div className="mt-20">
          <Reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
              Transparency
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Where Your Contribution Goes
            </h3>
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <GlassCard className="grid gap-10 p-8 md:grid-cols-2 md:p-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
                  Your Contribution Funds
                </p>
                <ul className="mt-5 space-y-3">
                  {CONTRIBUTION_USES.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-ink-secondary">
                      <Check size={16} className="shrink-0 text-accent-soft" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-good">
                  Already Covered by SVCIT
                </p>
                <ul className="mt-5 space-y-3">
                  {BUDGET_COVERED.map((item) => (
                    <li key={item.label} className="flex items-center gap-2.5 text-sm text-ink-secondary">
                      <CheckCircle2 size={16} className="shrink-0 text-good" />
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-ink-muted md:col-span-2 md:border-t md:border-border md:pt-6">
                Every contribution received will be used exclusively for expenses related to the
                Student Exchange Program at Sichuan Information Vocational Technology College
                (SVCIT), China.
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
