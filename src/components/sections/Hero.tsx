"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { PORTRAIT_SRC, PROFILE } from "@/lib/data";

const badgeVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.5 + i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const FLOATING_BADGES = [
  { label: "SIH 2024 Grand Finalist", position: "top-6 -left-6 md:-left-10" },
  { label: "Top 10 · TechExpo IIT Guwahati", position: "bottom-24 -right-6 md:-right-10" },
  { label: "SVCIT, China · 2026", position: "-bottom-4 left-8" },
];

export function Hero({ hasPortrait }: { hasPortrait: boolean }) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
        <div className="absolute right-[-10%] top-[30%] h-[28rem] w-[28rem] rounded-full bg-accent-2/10 blur-[120px]" />
        <div className="noise absolute inset-0 opacity-40" />
      </div>

      <div className="section-container grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary"
          >
            {PROFILE.degree} · {PROFILE.university}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            Building technology
            <br />
            <span className="gradient-text">beyond borders.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink-secondary"
          >
            Selected for an international student exchange focused on IoT at{" "}
            {PROFILE.destination}. Now inviting a small group of founders and
            organizations to partner in the next chapter of that journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#partner"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-primary px-7 py-3.5 text-sm font-medium text-bg transition-all hover:bg-accent-soft"
            >
              Become a Partner
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#journey"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-ink-primary transition-colors hover:border-border-strong"
            >
              Explore My Journey
              <ArrowDown size={16} />
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(110,139,255,0.75),rgba(180,139,250,0.55)_50%,transparent_78%)] blur-[55px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 0 }}
            animate={{ opacity: 1, scale: 1, y: [0, -3, 0] }}
            transition={{
              opacity: { duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
              y: { duration: 5, delay: 1, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-white/5 bg-black/40 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-shadow duration-500 ease-out hover:shadow-[0_30px_70px_-15px_rgba(110,139,255,0.4)]"
          >
            {hasPortrait ? (
              <>
                <Image
                  src={PORTRAIT_SRC}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1024px) 24rem, 80vw"
                  className="scale-150 object-cover object-[54%_10%] opacity-70 blur-[50px]"
                />
                <Image
                  src={PORTRAIT_SRC}
                  alt={`${PROFILE.name}, ${PROFILE.degree} student`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 24rem, 80vw"
                  className="origin-[54%_12%] scale-[1.24] object-cover object-[54%_10%] transition-transform duration-500 ease-out [mask-image:radial-gradient(ellipse_64%_74%_at_54%_38%,black_58%,transparent_88%)] [-webkit-mask-image:radial-gradient(ellipse_64%_74%_at_54%_38%,black_58%,transparent_88%)] group-hover:scale-[1.277]"
                />
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/25 via-bg-elevated to-accent-2/20">
                <span className="font-mono text-7xl font-semibold text-ink-primary/90">
                  AR
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          </motion.div>

          {FLOATING_BADGES.map((badge, i) => (
            <motion.div
              key={badge.label}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={badgeVariants}
              className={`glass absolute ${badge.position} rounded-xl px-4 py-2.5 text-xs font-medium text-ink-primary shadow-lg`}
            >
              {badge.label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
