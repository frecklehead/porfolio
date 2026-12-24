"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SKILLS } from "@/lib/content";

const slide = { type: "spring", stiffness: 170, damping: 26 };

export default function Skills() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const q = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-swatch]", {
          yPercent: 100,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.07,
          scrollTrigger: { trigger: "[data-swatches]", start: "top 75%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="skills" ref={root} className="overflow-hidden bg-forest pt-20 text-cream sm:pt-24">
      <div className="flex flex-col justify-between mx-auto max-w-6xl gap-4 px-5 pb-10 sm:px-8 lg:flex-row lg:items-end xl:px-0">
        <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">My palette</h2>
        <p className="max-w-[36ch] text-lg leading-snug lg:pb-2">
          The tools I reach for, picked up through real projects. All in green, obviously.
        </p>
      </div>

      <div data-swatches className="flex flex-col lg:h-[24rem] lg:flex-row">
        {SKILLS.map((s, i) => {
          const on = active === i;
          return (
            <motion.div
              key={s.title}
              initial={false}
              animate={{ flexGrow: wide ? (on ? 5 : 1) : 0 }}
              transition={slide}
              onPointerEnter={(e) => wide && e.pointerType === "mouse" && setActive(i)}
              className="relative overflow-hidden lg:min-w-0 lg:basis-0"
            >
              <div data-swatch className="relative h-full" style={{ backgroundColor: s.hex, color: s.dark ? "#FAFAF2" : "#17301F" }}>
                <h3 className="lg:absolute lg:inset-0">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`skill-${i}`}
                    onClick={() => setActive(i)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left focus-visible:-outline-offset-8 lg:h-full lg:flex-col lg:items-start lg:justify-start lg:gap-1 lg:px-3 xl:px-4"
                  >
                    <span className="whitespace-nowrap text-lg font-semibold">{s.title}</span>
                    <span aria-hidden="true" className="text-sm tabular-nums">{s.hex}</span>
                  </button>
                </h3>
                <motion.div
                  id={`skill-${i}`}
                  initial={false}
                  animate={wide ? { height: "auto", opacity: on ? 1 : 0, y: on ? 0 : 40 } : { height: on ? "auto" : 0, opacity: 1, y: 0 }}
                  transition={slide}
                  onAnimationComplete={() => !wide && ScrollTrigger.refresh()}
                  aria-hidden={!on}
                  className="pointer-events-none overflow-hidden lg:absolute lg:bottom-0 lg:left-0"
                >
                  <ul className="display px-5 pb-7 lg:px-3 xl:px-4 text-[1.6rem] lg:text-[1.9rem]" style={{ "--w": 72 }}>
                    {s.items.map((it) => (
                      <li key={it} className="whitespace-nowrap py-[0.06em]">{it}</li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
