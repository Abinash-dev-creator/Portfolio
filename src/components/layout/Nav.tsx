"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#journey", label: "Journey" },
  { href: "#projects", label: "Projects" },
  { href: "#why-china", label: "Why China" },
  { href: "#budget", label: "Budget" },
  { href: "#partner", label: "Partner" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="section-container">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300",
            scrolled ? "glass" : "border border-transparent"
          )}
        >
          <a
            href="#top"
            className="font-mono text-sm font-medium tracking-tight text-ink-primary"
          >
            Abinash Ray
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#partner"
            className="hidden rounded-full bg-ink-primary px-5 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-soft md:inline-flex"
          >
            Become a Partner
          </a>

          <button
            className="text-ink-primary md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="section-container mt-2 md:hidden"
          >
            <div className="glass flex flex-col gap-1 rounded-2xl p-3">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm text-ink-secondary transition-colors hover:bg-surface-strong hover:text-ink-primary"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#partner"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-xl bg-ink-primary px-4 py-3 text-center text-sm font-medium text-bg"
              >
                Become a Partner
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
