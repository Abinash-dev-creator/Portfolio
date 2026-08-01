import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { LinkedinIcon, GithubIcon } from "@/components/ui/BrandIcons";
import { CONTACT } from "@/lib/data";

const CHANNELS = [
  { icon: LinkedinIcon, label: "LinkedIn", value: "Connect professionally", href: CONTACT.linkedin },
  { icon: GithubIcon, label: "GitHub", value: "See the code behind the projects", href: CONTACT.github },
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about partnering."
          description="One message is enough to start the conversation — happy to share more detail, a call, or a short deck on request."
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CHANNELS.map((channel) => (
            <RevealItem key={channel.label}>
              <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                <GlassCard className="group flex h-full flex-col p-6 transition-colors hover:border-border-strong hover:bg-surface-strong">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent-soft">
                      <channel.icon size={18} />
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-ink-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary"
                    />
                  </div>
                  <p className="mt-5 font-semibold text-ink-primary">{channel.label}</p>
                  <p className="mt-1 truncate text-sm text-ink-secondary">{channel.value}</p>
                </GlassCard>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
