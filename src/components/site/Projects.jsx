"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { FEATURED, MORE } from "@/lib/content";
import { useLenis } from "./SmoothScroll";

const thumb = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const linkStyle = "underline decoration-2 underline-offset-4";

function Card({ project: p, index, onPlay }) {
  return (
    <article data-card className="mx-auto max-w-6xl pb-5 lg:sticky lg:top-20" style={{ zIndex: index + 1 }}>
      <div
        data-card-inner
        className={`grid origin-top gap-6 rounded-3xl p-4 sm:p-6 lg:min-h-[25rem] lg:grid-cols-[1fr_1.2fr] lg:gap-10 lg:p-8 ${p.fill}`}
      >
        <div className="flex min-w-0 flex-col">
          <h3 className="display text-[clamp(1.8rem,3vw,2.6rem)]">{p.title}</h3>
          <p className="mt-2 text-lg font-semibold leading-snug">{p.kind}</p>
          <p className="mt-4 max-w-[48ch] leading-relaxed lg:mt-auto lg:pt-6">{p.description}</p>
          <p className="mt-3 text-[0.95rem] font-medium">{p.tags.join(", ")}</p>
          <a
            href={p.source}
            target="_blank"
            rel="noopener noreferrer"
            className={`group mt-4 inline-flex items-center gap-1.5 self-start py-1 font-semibold ${linkStyle}`}
          >
            See the code
            <span className="sr-only"> for {p.title}</span>
            <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <motion.button
          type="button"
          onClick={() => onPlay(p)}
          initial="rest"
          animate="rest"
          whileHover="hover"
          className="relative order-first aspect-video w-full self-center overflow-hidden rounded-2xl bg-ink lg:order-none"
        >
          <motion.span
            className="absolute inset-0"
            variants={{ rest: { scale: 1.02 }, hover: { scale: 1.08 } }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Image src={thumb(p.video)} alt="" fill sizes="(min-width: 1024px) 620px, 95vw" className="object-cover" />
          </motion.span>
          <motion.span
            className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-sprout px-4 py-2 text-[0.95rem] font-semibold text-ink"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <Play aria-hidden="true" className="h-4 w-4 fill-current" />
            Watch demo<span className="sr-only"> of {p.title}</span>
          </motion.span>
        </motion.button>
      </div>
    </article>
  );
}

function MoreList({ onPlay }) {
  const [hovered, setHovered] = useState(null);
  const x = useSpring(0, { stiffness: 260, damping: 28 });
  const y = useSpring(0, { stiffness: 260, damping: 28 });

  return (
    <div
      className="mx-auto mt-16 max-w-6xl sm:mt-24"
      onPointerMove={(e) => {
        x.set(e.clientX + 24);
        y.set(e.clientY - 180);
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <h3 className="display text-[clamp(1.6rem,3vw,2.5rem)]">And a few more</h3>
      <ul className="mt-6 border-b border-ink/30">
        {MORE.map((p) => (
          <li
            key={p.title}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(p)}
            className="group relative grid gap-x-8 gap-y-2 border-t border-ink/30 py-4 sm:px-4 lg:grid-cols-[1.1fr_1.5fr_8rem] lg:items-center"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-bottom scale-y-0 bg-sprout transition-transform duration-300 ease-out group-hover:scale-y-100"
            />
            <h4 className="relative text-xl font-semibold">{p.title}</h4>
            <div className="relative">
              <p className="leading-snug">{p.description}</p>
              <p className="mt-1 text-[0.95rem] text-ink/75">{p.tags}</p>
            </div>
            <div className="relative flex gap-5 font-semibold">
              {p.video && (
                <button type="button" onClick={() => onPlay(p)} className={`py-2 ${linkStyle}`}>
                  Demo<span className="sr-only"> of {p.title}</span>
                </button>
              )}
              <a href={p.source || p.link} target="_blank" rel="noopener noreferrer" className={`py-2 ${linkStyle}`}>
                {p.source ? "Code" : "Post"}
                <span className="sr-only"> for {p.title}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>

      <motion.div style={{ x, y }} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block">
        <AnimatePresence>
          {hovered?.video && (
            <motion.div
              key={hovered.video}
              initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
              animate={{ scale: 1, opacity: 1, rotate: 2 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="absolute h-[158px] w-[280px] overflow-hidden rounded-2xl bg-ink"
            >
              <Image src={thumb(hovered.video)} alt="" fill sizes="280px" className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const root = useRef(null);
  const [playing, setPlaying] = useState(null);
  const lenis = useLenis();

  const play = (p) => {
    lenis.current?.stop();
    setPlaying(p);
  };
  const close = () => {
    lenis.current?.start();
    setPlaying(null);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const cards = gsap.utils.toArray("[data-card]");
        // Each card sinks back as the next one slides over it.
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card.querySelector("[data-card-inner]"), {
            scale: 0.93,
            rotate: i % 2 ? 1 : -1,
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 80px", scrub: true },
          });
        });
      });
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-heading]",
          { "--w": 60 },
          {
            "--w": 104,
            ease: "none",
            scrollTrigger: { trigger: "[data-heading]", start: "top bottom", end: "top 35%", scrub: true },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section id="projects" ref={root} className="bg-cream px-4 py-20 text-ink sm:px-8 sm:py-28">
      <h2 data-heading className="display mx-auto mb-8 max-w-6xl text-[clamp(2.5rem,5.6vw,4.75rem)] sm:mb-12" style={{ "--w": 104 }}>
        Projects
      </h2>
      {/* The wrapper is what releases the last sticky card before the list below. */}
      <div>
        {FEATURED.map((p, i) => (
          <Card key={p.title} project={p} index={i} onPlay={play} />
        ))}
      </div>
      <MoreList onPlay={play} />

      <Dialog.Root open={!!playing} onOpenChange={(o) => !o && close()}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/90 data-[state=open]:animate-in data-[state=open]:fade-in" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed left-1/2 top-1/2 z-[70] w-[min(94vw,1100px,140svh)] -translate-x-1/2 -translate-y-1/2 text-cream"
          >
            <div className="mb-3 flex items-center justify-between">
              <Dialog.Title className="text-xl font-semibold">{playing?.title}</Dialog.Title>
              <Dialog.Close aria-label="Close video" className="grid h-11 w-11 place-items-center rounded-xl bg-sprout text-ink">
                <X size={20} />
              </Dialog.Close>
            </div>
            <div className="aspect-video overflow-hidden rounded-2xl bg-black">
              {playing && (
                <iframe
                  title={`${playing.title} demo`}
                  src={`https://www.youtube-nocookie.com/embed/${playing.video}?autoplay=1`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
