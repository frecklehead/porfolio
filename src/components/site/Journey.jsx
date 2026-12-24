"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

function Photo({ src, alt, className, position = "50% 50%" }) {
  return (
    <div className={`relative w-full shrink-0 overflow-hidden rounded-3xl lg:self-center ${className}`}>
      <div data-drift className="absolute inset-y-0 -left-[8%] w-[116%]">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}

function Chapter({ title, children }) {
  return (
    <div className="shrink-0 lg:w-[25rem] lg:self-center">
      <h3 className="display text-[clamp(1.6rem,2.6vw,2.3rem)]">{title}</h3>
      <p className="mt-3 max-w-[42ch] text-lg leading-relaxed">{children}</p>
    </div>
  );
}

export default function Journey() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        const travel = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray("[data-drift]").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, containerAnimation: travel, start: "left right", end: "right left", scrub: true },
            }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section
      id="about"
      ref={root}
     
      className="overflow-hidden bg-pistachio text-ink motion-reduce:lg:overflow-x-auto"
    >
      <div
        ref={track}
        className="flex flex-col gap-10 px-5 py-20 sm:px-8 lg:h-svh lg:min-h-[600px] lg:w-max lg:flex-row lg:gap-[5vw] lg:px-[8vw] lg:py-10"
      >
        <h2 className="display shrink-0 text-[clamp(2.5rem,5.6vw,4.75rem)] lg:self-center">
          How I<br />got here
        </h2>
        <Photo src="/IMG_2577.JPG" alt="Prashamsa on a terracotta balcony in a white dress" className="aspect-[4/5] lg:aspect-auto lg:h-[60vh] lg:w-[24vw]" position="50% 45%" />
        <Chapter title="2020">
          I dove into tech like a curious cat discovering a ball of yarn. Then lockdown hit, and I decided to become a competitive
          programming genius. Me and algorithms? It became more of a long-distance thing.
        </Chapter>
        <Chapter title="College">
          I joined the Weather App Developers Anonymous club, because everyone has to make at least one. I swam through oceans of
          documentation and made YouTube tutorials my personal Netflix.
        </Chapter>
        <Photo src="/IMG_2575.JPG" alt="Prashamsa taking a selfie on a rocky mountain trail with a trekking pole" className="aspect-[4/5] lg:aspect-auto lg:h-[66vh] lg:w-[27vw]" position="50% 30%" />
        <Chapter title="Off screen">
          Away from my laptop, I&apos;m painting, following trails around Nepal, playing basketball, or saying yes to karaoke. Master of none, lover of
          all. Sushi is my kryptonite.
        </Chapter>
        <Photo src="/IMG_2578.JPG" alt="Prashamsa sitting on a rock beside a high mountain lake" className="aspect-[4/5] lg:aspect-auto lg:h-[62vh] lg:w-[42vw]" position="50% 75%" />
        <Chapter title="Next">
          I want to keep growing as a developer and work with people who use technology to solve real problems. The training wheels are
          off.
        </Chapter>
      </div>
    </section>
  );
}
