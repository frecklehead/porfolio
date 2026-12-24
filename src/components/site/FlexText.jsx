"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const MIN = 50;
const MAX = 150;

/**
 * One line of display type whose letters widen near the pointer. The widths
 * always add up to roughly the same total, so the line keeps its length.
 */
export default function FlexText({ text, as: Tag = "h1", base = 100, className = "" }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const letters = gsap.utils.toArray("[data-letter]", root.current);
        const n = letters.length;

        gsap.from(letters, {
          yPercent: 115,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.045,
          scrollTrigger: { trigger: root.current, start: "top 95%", once: true },
        });

        if (!window.matchMedia("(hover: hover)").matches) return;

        const area = root.current.closest("section, footer") ?? root.current;
        const spread = (at) => {
          const pull = letters.map((_, i) => Math.exp(-((i - at) ** 2) / 2.2));
          const mean = pull.reduce((a, b) => a + b, 0) / n;
          return pull.map((p) => gsap.utils.clamp(MIN, MAX, base + (p - mean) * 78));
        };
        const stretch = (widths, vars) =>
          letters.forEach((el, i) => gsap.to(el, { "--w": widths[i], overwrite: "auto", ...vars }));
        const move = (e) => {
          const r = root.current.getBoundingClientRect();
          stretch(spread(((e.clientX - r.left) / r.width) * n - 0.5), { duration: 0.7, ease: "power3.out" });
        };
        const leave = () => stretch(letters.map(() => base), { duration: 1.1, ease: "elastic.out(1, 0.5)" });

        area.addEventListener("pointermove", move);
        area.addEventListener("pointerleave", leave);
        return () => {
          area.removeEventListener("pointermove", move);
          area.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: root }
  );

  return (
    <Tag ref={root} aria-label={text} className={`display flex justify-center overflow-hidden whitespace-nowrap ${className}`}>
      {[...text].map((c, i) => (
        <span key={i} data-letter aria-hidden="true" className="inline-block" style={{ "--w": base, fontVariationSettings: '"wdth" var(--w)' }}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </Tag>
  );
}
