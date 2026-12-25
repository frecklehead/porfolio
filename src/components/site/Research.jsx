"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RESEARCH } from "@/lib/content";

const LEVELS = [14, 30, 52, 24, 64, 40, 18, 46, 28, 12];

// One small picture per topic, all drawn at the same size.
const PICTURES = {
  // Overlapping voices, with one picked out.
  speech: (
    <g strokeWidth="7" strokeLinecap="round">
      {LEVELS.map((h, i) => (
        <g key={i}>
          <path d={`M${44 + i * 24} ${70 - h / 2} v${h}`} stroke="#D9EE9B" />
          <path d={`M${56 + i * 24} ${70 - LEVELS[9 - i] / 3} v${(LEVELS[9 - i] * 2) / 3}`} stroke="#94BD9B" opacity="0.4" />
        </g>
      ))}
    </g>
  ),
  // The same scene in a new post and an older video.
  video: (
    <g>
      {[24, 188].map((x, i) => (
        <g key={x} transform={`translate(${x} 26)`}>
          <rect width="108" height="88" rx="14" fill={i ? "#D9EE9B" : "#94BD9B"} />
          <path d="M14 72 L42 34 L60 56 L72 44 L94 72 Z" fill="#24523B" />
          <circle cx="80" cy="24" r="8" fill="#24523B" />
        </g>
      ))}
      <path d="M142 70 H178" stroke="#FAFAF2" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 10" />
    </g>
  ),
  // Hosts on a switch, with one connection cut.
  network: (
    <g strokeWidth="4" strokeLinecap="round">
      <path d="M60 34 L160 70 L260 70" stroke="#94BD9B" fill="none" />
      <path d="M60 106 L98 92 M126 82 L160 70" stroke="#F6CFD6" />
      <circle cx="60" cy="34" r="15" fill="#94BD9B" />
      <circle cx="60" cy="106" r="15" fill="#F6CFD6" />
      <circle cx="160" cy="70" r="21" fill="#D9EE9B" />
      <circle cx="260" cy="70" r="15" fill="#94BD9B" />
    </g>
  ),
};

export default function Research() {
  return (
    <section id="research" className="bg-forest px-5 py-20 text-cream sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">Research</h2>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {RESEARCH.map((r, i) => (
            <motion.li
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 140, damping: 20 }}
              className="flex flex-col rounded-3xl bg-cream/10 p-6"
            >
              <svg viewBox="0 0 320 140" aria-hidden="true" className="mx-auto w-full max-w-xs">{PICTURES[r.picture]}</svg>
              <p className="mt-6 text-[0.95rem] text-sprout">{r.field}</p>
              <h3 className="mt-1.5 text-xl font-semibold leading-snug">{r.title}</h3>
              <p className="mt-3 leading-relaxed text-cream/90">{r.text}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5">
                <p className="py-1 font-medium">{r.status}</p>
                {r.code && (
                  <a href={r.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1 font-semibold underline decoration-2 underline-offset-4">
                    Code <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
