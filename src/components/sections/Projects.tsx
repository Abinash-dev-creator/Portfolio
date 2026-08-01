"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Sprout, ClipboardCheck, Radio } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { PROJECTS, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const ICONS: Record<string, typeof Sprout> = {
  "ai-soilbuddy": Sprout,
  "sih-monitoring-system": ClipboardCheck,
  "iot-china": Radio,
};

const STATUS_LABEL: Record<Project["status"], string> = {
  shipped: "Delivered",
  recognized: "Recognized",
  upcoming: "In Progress",
};

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[project.id] ?? Sprout;

  return (
    <RevealItem>
      <GlassCard
        className={cn(
          "flex h-full flex-col p-7 transition-all duration-300",
          "hover:border-border-strong hover:bg-surface-strong"
        )}
      >
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-soft">
            <Icon size={20} />
          </div>
          <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-ink-muted">
            {STATUS_LABEL[project.status]}
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-wide text-accent-soft">
          {project.tag} · {project.year}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
          {project.summary}
        </p>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-6 flex items-center gap-2 text-sm font-medium text-ink-primary"
        >
          {open ? "Hide details" : "View details"}
          <ChevronDown
            size={16}
            className={cn("transition-transform duration-300", open && "rotate-180")}
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-2 border-t border-border pt-4">
                {project.details.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm text-ink-secondary">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-soft" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </RevealItem>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Projects"
          title="Engineering that ships, not just ideates."
          description="A running log of what's been built so far — and what the China exchange will feed into next."
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
