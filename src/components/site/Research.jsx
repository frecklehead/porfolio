"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { MORE_RESEARCH, PAPER } from "@/lib/content";

function Node({ x, y, w = 104, label, fill = "#FAFAF2", color = "#17301F", ...rest }) {
  return (
    <g {...rest}>
      <rect x={x - w / 2} y={y - 22} width={w} height="44" rx="22" fill={fill} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="600" fill={color}>{label}</text>
    </g>
  );
}

/** The paper as a picture: every flow is scored by the controller, and the attacker is cut off. */
function Diagram() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 1.6,
          defaults: { ease: "power1.inOut" },
          scrollTrigger: { trigger: root.current, start: "top 85%", end: "bottom 10%", toggleActions: "play pause resume pause" },
        });
        tl.set("[data-block]", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" })
          .set("[data-bad-line]", { opacity: 1 })
          .set("[data-verdict]", { opacity: 0 })
          .fromTo("[data-good]", { x: 0, y: 0, opacity: 1 }, { x: 180, y: 85, duration: 0.9 })
          .to("[data-good]", { x: 380, y: 85, duration: 0.9 })
          .to("[data-good]", { opacity: 0, duration: 0.2 })
          .fromTo("[data-bad]", { x: 0, y: 0, opacity: 1 }, { x: 180, y: -85, duration: 0.9 }, 0.7)
          .fromTo("[data-query]", { y: 0, opacity: 1 }, { y: -120, duration: 0.7 })
          .to("[data-query]", { opacity: 0, duration: 0.1 })
          .fromTo("[data-model]", { scale: 1 }, { scale: 1.07, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 3 })
          .to("[data-verdict]", { opacity: 1, duration: 0.3 })
          .to("[data-bad]", { x: 90, y: -42, duration: 0.5 })
          .to("[data-block]", { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2.5)" }, "<0.2")
          .to("[data-bad-line]", { opacity: 0.25, duration: 0.3 }, "<")
          .to("[data-bad]", { opacity: 0, duration: 0.3 });
      });
    },
    { scope: root }
  );

  return (
    <svg
      ref={root}
      viewBox="0 0 520 330"
      role="img"
      aria-label="Hosts send traffic through a switch. The controller scores each flow with a CNN and LSTM model, and blocks the attacker."
      className="w-full"
    >
      <g stroke="#94BD9B" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M80 115 L260 200" />
        <path data-bad-line d="M80 285 L260 200" stroke="#F6CFD6" />
        <path d="M260 200 L460 200" />
        <path d="M260 200 L260 65" strokeDasharray="2 9" />
      </g>
      <circle data-good cx="80" cy="115" r="8" fill="#D9EE9B" className="motion-reduce:hidden" />
      <circle data-bad cx="80" cy="285" r="8" fill="#F6CFD6" className="motion-reduce:hidden" />
      <circle data-query cx="260" cy="200" r="7" fill="#FAFAF2" opacity="0" />
      <Node x={70} y={115} label="Host" />
      <Node x={70} y={285} label="Attacker" fill="#F6CFD6" />
      <Node x={260} y={200} label="Switch" fill="#94BD9B" />
      <Node x={455} y={200} label="Server" />
      <Node data-model x={260} y={52} w={190} label="CNN+LSTM controller" fill="#D9EE9B" />
      <text data-verdict x="370" y="57" fontSize="15" fontWeight="600" fill="#F6CFD6">Attack found</text>
      <g data-block transform="translate(170 242)">
        <circle r="16" fill="#17301F" />
        <path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#F6CFD6" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function Research() {
  return (
    <section id="research" className="bg-forest px-5 py-20 text-cream sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">Research</h2>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="inline-block rounded-full bg-sprout px-3.5 py-1.5 text-[0.95rem] font-semibold text-ink">Accepted at IEEE TENCON</p>
            <h3 className="mt-5 text-[clamp(1.5rem,2.6vw,2.2rem)] font-semibold leading-tight tracking-tight">{PAPER.title}</h3>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-cream/90">{PAPER.text}</p>
            <a href={PAPER.code} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 py-1 font-semibold underline decoration-2 underline-offset-4">
              Research code <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <Diagram />
        </div>

        <dl className="mt-12 grid gap-6 sm:grid-cols-3">
          {PAPER.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-cream/85">{f.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-sprout">{f.value}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-16 text-xl font-semibold">Also working on</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {MORE_RESEARCH.map((r, i) => (
            <motion.li
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 140, damping: 20 }}
              className="rounded-3xl bg-cream/10 p-6"
            >
              <p className="text-[0.95rem] text-sprout">{r.field}</p>
              <p className="mt-1.5 text-xl font-semibold leading-snug">{r.title}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
