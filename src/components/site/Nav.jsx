"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { NAV } from "@/lib/content";

const glide = { type: "spring", stiffness: 320, damping: 32 };

export default function Nav() {
  const [active, setActive] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  // Out of the way while reading, back as soon as you scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y < 80 || delta < -4) setHidden(false);
    else if (delta > 4) setHidden(true);
  });

  useGSAP(() => {
    NAV.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top 40%",
        end: "bottom 40%",
        refreshPriority: -1,
        onToggle: (self) => setActive((a) => (self.isActive ? href : a === href ? null : a)),
      });
    });
  });

  useEffect(() => {
    if (!open) return;
    const key = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
      initial={{ y: -120 }}
      animate={{ y: hidden && !open ? -120 : 0 }}
      transition={glide}
      onFocusCapture={() => setHidden(false)}
    >
      <nav aria-label="Main" className="w-full rounded-3xl bg-cream p-1.5 text-[0.95rem] text-ink shadow-[0_6px_24px_-8px_rgba(23,48,31,0.35)] md:w-auto">
        <ul className="hidden items-center md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                aria-current={active === n.href ? "true" : undefined}
                className="relative block rounded-full px-3.5 py-2 font-medium transition-colors hover:text-forest"
              >
                {active === n.href && (
                  <motion.span layoutId="nav-active" transition={glide} className="absolute inset-0 rounded-full bg-matcha" />
                )}
                <span className="relative">{n.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between pl-3 md:hidden">
          <a href="#top" className="py-2 font-semibold">Prashamsa Aryal</a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full bg-matcha"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden md:hidden"
            >
              <ul className="grid grid-cols-2 gap-1 pt-2">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} onClick={() => setOpen(false)} className="block rounded-2xl px-3 py-3 text-lg font-medium active:bg-matcha">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
