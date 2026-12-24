"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const TEXT =
  "Hi, I'm Pra. I'm in my final year of Electronics and Communication Engineering at Pulchowk Campus. I started out building weather apps and online stores. Now I split my time between web apps, machine learning, and figuring out what's happening on a network.";

export default function Intro() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-word]", {
          opacity: 0.16,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 62%", end: "bottom 78%", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="bg-cream px-5 py-24 text-ink sm:px-8 sm:py-32">
      <p className="mx-auto max-w-4xl text-[clamp(1.4rem,2.6vw,2.35rem)] font-medium leading-[1.3] tracking-tight">
        {TEXT.split(" ").map((w, i) => (
          <span key={i} data-word>
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
