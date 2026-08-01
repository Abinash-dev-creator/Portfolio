"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ACHIEVEMENTS } from "@/lib/data";

export function Achievements() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Proof, Not Promises"
          title="A track record built one selection at a time."
          description="Every line here is a competitive selection — not a participation certificate."
        />

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[2.05rem] hidden h-px bg-border md:block" />

          <RevealGroup className="grid gap-10 md:grid-cols-4 md:gap-6">
            {ACHIEVEMENTS.map((item) => (
              <RevealItem key={item.id}>
                <div className="relative flex flex-col">
                  <div className="hidden md:flex md:h-4 md:items-center">
                    <span className="h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg" />
                  </div>
                  <p className="mt-4 font-mono text-3xl font-semibold tracking-tight text-ink-primary md:mt-6">
                    {item.date}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
