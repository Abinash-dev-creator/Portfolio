"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Camera, Presentation, Users, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JOURNEY } from "@/lib/data";

const IMAGE_PLACEHOLDER_ICONS: Record<string, LucideIcon> = {
  "Campus Ambassador Certificate": Award,
  "College Visit Photo": Camera,
  "Speaking Session Photo": Presentation,
  "Student Interaction Photo": Users,
};

export function Journey() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dotRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (progressRef.current && trackRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 55%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          }
        );
      }

      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
            },
          }
        );

        const dot = dotRefs.current[i];
        if (dot) {
          gsap.fromTo(
            dot,
            { backgroundColor: "rgba(255,255,255,0.08)", scale: 0.8 },
            {
              backgroundColor: "var(--accent)",
              scale: 1.15,
              duration: 0.4,
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: "top 60%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={sectionRef} className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="The Journey"
          title="From a first hackathon to a second country."
          description="Four chapters, each building on the last — from a national finale to an international exchange focused on IoT."
        />

        <div ref={trackRef} className="relative mt-20 pl-10 md:pl-14">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[11px]" />
          <div
            ref={progressRef}
            className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent to-accent-2 md:left-[11px]"
          />

          <div className="flex flex-col gap-20 md:gap-28">
            {JOURNEY.map((chapter, i) => (
              <div
                key={chapter.id}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className="relative"
              >
                <div
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  className="absolute -left-10 top-1.5 h-4 w-4 rounded-full ring-4 ring-bg md:-left-14"
                />

                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
                  {chapter.kicker} · {chapter.year}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {chapter.title}
                </h3>

                <ul className="mt-5 max-w-2xl space-y-2.5">
                  {chapter.body.map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-base leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                      {line}
                    </li>
                  ))}
                </ul>

                {chapter.images && (
                  <div className="mt-6 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                    {chapter.images.map((label) => {
                      const Icon = IMAGE_PLACEHOLDER_ICONS[label] ?? Camera;
                      return (
                        <div
                          key={label}
                          className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-surface p-3 text-center transition-colors hover:border-border-strong"
                        >
                          <Icon size={18} className="text-ink-muted" />
                          <span className="text-[11px] leading-tight text-ink-muted">
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                <p className="mt-5 font-mono text-sm text-ink-muted">
                  “{chapter.message}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
