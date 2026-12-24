"use client";
import { motion } from "framer-motion";
import { GitMerge } from "lucide-react";
import { CREDENTIALS, MERGED, WORK } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="bg-cream px-5 py-20 text-ink sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">Work</h2>
        <ul className="mt-8 border-b border-ink/30">
          {WORK.map((w) => (
            <li key={w.title} className="grid gap-x-6 gap-y-0.5 border-t border-ink/30 py-4 sm:grid-cols-[9rem_1fr_1fr] sm:items-baseline">
              <p className="text-[0.95rem]">{w.when}</p>
              <h3 className="text-xl font-semibold">{w.title}</h3>
              {w.href ? (
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="justify-self-start underline decoration-1 underline-offset-4">{w.org}</a>
              ) : (
                <p>{w.org}</p>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h3 className="text-xl font-semibold">Merged in open source</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {MERGED.map((m) => (
                <li key={m.repo}>
                  <motion.a
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="block h-full rounded-3xl bg-pistachio p-6"
                  >
                    <GitMerge aria-hidden="true" className="h-5 w-5 text-forest" />
                    <p className="mt-4 text-lg font-semibold">{m.repo}</p>
                    <p className="mt-1.5 leading-snug">{m.text}</p>
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Credentials</h3>
            <ul className="mt-4 space-y-3 leading-snug">
              {CREDENTIALS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
