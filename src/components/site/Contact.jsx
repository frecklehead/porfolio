"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EMAIL, SOCIALS } from "@/lib/content";
import FlexText from "./FlexText";
import Magnetic from "./Magnetic";

function NepalTime() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kathmandu" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <p>{time ? `It's ${time} in Nepal` : "Based in Nepal"}</p>;
}

export default function Contact() {
  const [status, setStatus] = useState("Copy email");

  useEffect(() => {
    if (status === "Copy email") return;
    const id = setTimeout(() => setStatus("Copy email"), 2200);
    return () => clearTimeout(id);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Copied!");
    } catch {
      setStatus("Couldn't copy");
    }
  };

  return (
    <footer id="contact" className="flex flex-col overflow-hidden bg-forest px-5 pb-6 pt-20 text-cream sm:pt-28 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <p className="max-w-[26ch] text-[clamp(1.5rem,2.6vw,2.35rem)] font-semibold leading-[1.2] tracking-tight">
            Have a project in mind, or something exciting to build together?
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Magnetic>
              <a href={`mailto:${EMAIL}`} className="block rounded-full bg-sprout px-5 py-3 font-semibold text-ink transition-colors hover:bg-cream">
                {EMAIL}
              </a>
            </Magnetic>
            <Magnetic>
              <button type="button" onClick={copy} className="block w-40 overflow-hidden rounded-full bg-cream px-5 py-3 font-semibold text-ink">
                <span aria-live="polite" className="block">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={status}
                      className="block"
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      {status}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </Magnetic>
          </div>
          <p className="mt-4">I usually reply within 24 to 48 hours.</p>
        </div>

        <ul className="text-lg font-semibold lg:justify-self-end lg:text-right">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <motion.a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: -8 }}
                className="inline-block py-1 underline decoration-2 underline-offset-4"
              >
                {s.label}
              </motion.a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-14 w-full max-w-6xl">
        <FlexText as="h2" text="Say hello" className="pb-[0.24em] text-[clamp(3.4rem,10vw,8.5rem)] text-sprout" />
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 text-[0.95rem] font-medium">
          <p>© {new Date().getFullYear()} Prashamsa Aryal</p>
          <NepalTime />
          <a href="#top" className="underline decoration-2 underline-offset-4">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
