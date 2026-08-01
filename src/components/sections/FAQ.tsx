"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { FAQS } from "@/lib/data";
import { cn } from "@/lib/utils";

function FaqRow({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <GlassCard className="overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-medium text-ink-primary">{question}</span>
        <Plus
          size={18}
          className={cn(
            "shrink-0 text-ink-secondary transition-transform duration-300",
            open && "rotate-45"
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-ink-secondary">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="FAQ"
          title="Straight answers, no hedging."
        />

        <RevealGroup className="mx-auto mt-16 flex max-w-3xl flex-col gap-4">
          {FAQS.map((faq) => (
            <RevealItem key={faq.question}>
              <FaqRow question={faq.question} answer={faq.answer} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
