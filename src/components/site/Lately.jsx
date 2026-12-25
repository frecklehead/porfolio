"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LATELY, SIDE_LINKS } from "@/lib/content";

export default function Lately() {
  return (
    <section id="lately" className="bg-cream px-5 py-20 text-ink sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">Lately</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {LATELY.map((l, i) => (
            <motion.li
              key={l.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 140, damping: 20 }}
              className={`flex flex-col items-start rounded-3xl p-6 sm:p-8 ${l.fill}`}
            >
              <h3 className="text-2xl font-semibold leading-tight tracking-tight">{l.title}</h3>
              <p className="mt-2 text-lg leading-snug">{l.text}</p>
              {l.href && (
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 py-1 font-semibold underline decoration-2 underline-offset-4">
                  {l.link} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              )}
            </motion.li>
          ))}
        </ul>
        <p className="mt-8 text-lg leading-relaxed">
          Also online:{" "}
          {SIDE_LINKS.map((s, i) => (
            <span key={s.href}>
              {i > 0 && ", and "}
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-2 underline-offset-4">{s.label}</a>
              , {s.text}
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}
