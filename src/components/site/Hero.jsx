"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import FlexText from "./FlexText";
import Magnetic from "./Magnetic";

const rise = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};
const ease = [0.2, 0.8, 0.2, 1];

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-photo-inner]", { yPercent: 105, duration: 1.4, ease: "expo.out", delay: 0.25 });

        // The photo grows until its grass is the whole background.
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "+=170%",
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          })
          .to("[data-photo]", { width: "100%", height: "100%", borderRadius: 0, duration: 1, ease: "power2.inOut" }, 0)
          .to("[data-name]", { yPercent: -30, duration: 1, ease: "power2.in" }, 0)
          .to("[data-side]", { autoAlpha: 0, y: -50, duration: 0.35 }, 0)
          .to("[data-shade]", { opacity: 1, duration: 0.3 }, 0.8)
          .from("[data-line]", { yPercent: 120, duration: 0.5, stagger: 0.12, ease: "power3.out" }, 0.9)
          .to({}, { duration: 0.35 });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="top"
      ref={root}
     
      className="relative flex h-svh min-h-[600px] flex-col overflow-hidden bg-matcha text-ink"
    >
      <div data-name className="px-3 pt-24 lg:pt-[5.5rem]">
        <FlexText text="Prashamsa Aryal" base={84} className="pb-[0.14em] pt-[0.08em] text-[10vw] lg:text-[8.6vw]" />
      </div>

      <div
        data-side
        className="relative z-10 flex flex-col gap-5 px-5 pt-3 sm:px-8 lg:absolute lg:bottom-10 lg:left-0 lg:max-w-[30vw] lg:pt-0"
      >
        <motion.p {...rise} transition={{ delay: 0.7, duration: 0.8, ease }} className="max-w-[30ch] text-lg font-medium leading-snug lg:text-xl">
          Software engineer and AI researcher, turning ideas into products people can actually use.
        </motion.p>
        <motion.div {...rise} transition={{ delay: 0.85, duration: 0.8, ease }} className="flex flex-wrap gap-3">
          <Magnetic>
            <a href="#research" className="block rounded-full bg-forest px-5 py-3 text-[0.95rem] font-semibold text-cream transition-colors hover:bg-ink">
              See my work
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className="block rounded-full bg-cream px-5 py-3 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-sprout">
              Contact me
            </a>
          </Magnetic>
        </motion.div>
      </div>

      <motion.div
        {...rise}
        transition={{ delay: 1, duration: 0.8, ease }}
        className="absolute bottom-10 right-8 hidden text-right lg:block"
      >
        <div data-side>
          <p className="font-semibold">Open to work</p>
          <p>Final-year ECE, Kathmandu</p>
          <ArrowDown aria-hidden="true" className="ml-auto mt-3 h-6 w-6" />
        </div>
      </motion.div>

      <div
        data-photo
        className="absolute bottom-0 left-1/2 h-[50%] w-[68%] -translate-x-1/2 overflow-hidden rounded-t-[2rem] sm:w-[44%] lg:h-[66%] lg:w-[27%]"
      >
        <div data-photo-inner className="relative h-full w-full">
          <Image
            src="/IMG_2574.JPG"
            alt="Prashamsa lying on green grass, winking at the camera"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_38%]"
          />
          <div data-shade className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent opacity-0" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 text-cream motion-reduce:hidden sm:p-10">
        <p className="overflow-hidden text-base font-medium sm:text-xl">
          <span data-line className="block">If my life were a CSS file, everything would have</span>
        </p>
        <p className="display overflow-hidden pt-2 text-[8vw] text-sprout sm:text-[5vw]">
          <span data-line className="block pb-[0.15em]">background: green</span>
        </p>
      </div>
    </section>
  );
}
