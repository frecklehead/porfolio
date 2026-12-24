"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { AI_PATH } from "@/lib/content";

export default function AiPath() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // A stem that grows as you read.
        gsap.from("[data-stem]", {
          scaleY: 0,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: { trigger: "[data-path]", start: "top 65%", end: "bottom 65%", scrub: 0.4 },
        });
        gsap.utils.toArray("[data-leaf]").forEach((leaf) =>
          gsap.from(leaf, {
            scale: 0,
            rotate: -90,
            transformOrigin: "0% 100%",
            duration: 0.7,
            ease: "back.out(2)",
            scrollTrigger: { trigger: leaf, start: "top 65%", toggleActions: "play none none reverse" },
          })
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="ai" ref={root} className="bg-pistachio px-5 py-20 text-ink sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">My path in AI</h2>
          <p className="mt-4 max-w-[36ch] text-lg leading-relaxed">
            From writing the algorithms by hand to publishing research, with a few hackathons along the way.
          </p>
        </div>
        <ol data-path className="relative space-y-10 pl-12">
          <span data-stem aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-[3px] rounded-full bg-forest" />
          {AI_PATH.map((s) => (
            <li key={s.title} className="relative">
              <svg data-leaf aria-hidden="true" viewBox="0 0 24 24" className="absolute -left-[35px] top-0 h-7 w-7">
                <path d="M0 24 C0 8 8 0 24 0 C24 16 16 24 0 24 Z" fill="#5C9A70" />
              </svg>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              >
                <p className="text-[0.95rem] font-medium text-forest">{s.label}</p>
                <h3 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-[54ch] leading-relaxed">{s.text}</p>
                {s.href && (
                  <a
                    href={s.href}
                    {...(s.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="mt-2 inline-block py-1 font-semibold underline decoration-2 underline-offset-4"
                  >
                    {s.link}
                  </a>
                )}
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
