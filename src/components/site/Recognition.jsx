"use client";
import { motion } from "framer-motion";
import { WINS } from "@/lib/content";

export default function Recognition() {
  return (
    <section id="achievements" className="overflow-hidden bg-blush px-5 py-20 text-ink sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="display text-[clamp(2.5rem,5.6vw,4.75rem)]">Little wins</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WINS.map((w, i) => (
            <motion.li
              key={w.title}
              initial={{ opacity: 0, y: 50, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className="flex min-h-[13rem] flex-col rounded-3xl bg-cream p-6"
            >
              <p className="font-medium text-forest">{w.year}</p>
              <h3 className="mt-auto pt-6 text-xl font-semibold leading-snug">{w.title}</h3>
              <p className="mt-2 leading-snug">{w.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
