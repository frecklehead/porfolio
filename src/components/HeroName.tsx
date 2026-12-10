import { useEffect, useRef, useState } from "react";

const NAME = ["Prashamsa", "Aryal"];
const FULL_NAME = NAME.join(" ");

export default function HeroName({ ready }: { ready: boolean }) {
  const [letters, setLetters] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const heading = title.current;
    if (!heading) return;
    const release = () => heading.removeAttribute("data-reserve-name");
    // Restore intrinsic sizing as soon as the actual heading face is available.
    void document.fonts.load('600 1em Oswald', FULL_NAME).then(release, release);
  }, []);

  const audio = useRef<AudioContext | null>(null);
  const stopAudio = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || typeof AudioContext === "undefined") {
      return;
    }

    const startAudio = () => {
      try {
        audio.current ??= new AudioContext();
        if (audio.current.state === "suspended") void audio.current.resume().catch(() => {});
      } catch {
        // The name can still animate when the browser disallows audio.
      }
    };

    const listeners = new AbortController();
    const options = { capture: true, signal: listeners.signal };
    startAudio();
    window.addEventListener("pointerup", startAudio, options);
    window.addEventListener("keydown", startAudio, options);

    const cleanup = () => {
      listeners.abort();
      if (audio.current) void audio.current.close().catch(() => {});
      audio.current = null;
      stopAudio.current = null;
    };
    stopAudio.current = cleanup;
    return cleanup;
  }, []);

  useEffect(() => {
    if (!ready) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setLetters(FULL_NAME.length);
      return;
    }

    const context = audio.current;
    const click = context?.createBuffer(1, Math.round(context.sampleRate * 0.055), context.sampleRate);
    if (click) {
      const samples = click.getChannelData(0);
      for (let sample = 0; sample < samples.length; sample += 1) {
        samples[sample] = (Math.random() * 2 - 1) * Math.exp(-8 * sample / samples.length);
      }
    }

    let typed = 0;
    let timer = 0;

    const typeNext = () => {
      typed += 1;
      setLetters(typed);

      if (!reducedMotion.matches && context?.state === "running" && click && FULL_NAME[typed - 1] !== " ") {
        const key = context.createBufferSource();
        const tone = context.createBiquadFilter();
        const volume = context.createGain();
        key.buffer = click;
        tone.type = "bandpass";
        tone.frequency.value = typed % 2 === 0 ? 1000 : 1450;
        volume.gain.value = 0.22;
        key.connect(tone).connect(volume).connect(context.destination);
        key.start();
      }

      if (typed < FULL_NAME.length) {
        timer = window.setTimeout(typeNext, FULL_NAME[typed - 1] === " " ? 170 : 95);
      } else {
        timer = window.setTimeout(() => stopAudio.current?.(), 120);
      }
    };

    timer = window.setTimeout(typeNext, 40);
    return () => window.clearTimeout(timer);
  }, [ready]);

  return (
    <div data-hero-rise className="min-w-0">
      <h1 ref={title} data-reserve-name="" className="flex flex-wrap items-baseline gap-x-[0.22em] font-oswald text-[clamp(2.55rem,10vw,4.6rem)] font-semibold uppercase leading-[0.98] tracking-[-0.025em] md:text-[clamp(3.4rem,7vw,6.75rem)]">
        <span className="sr-only">{FULL_NAME}</span>
        {NAME.map((word, index) => {
          const start = index === 0 ? 0 : NAME[0].length + 1;
          const count = Math.max(0, Math.min(word.length, letters - start));
          const active = letters >= start && (index === NAME.length - 1 || count < word.length);
          return (
            <span key={word} aria-hidden="true" className="relative inline-grid whitespace-nowrap">
              <span className="invisible col-start-1 row-start-1 motion-reduce:visible">{word}</span>
              <span className="col-start-1 row-start-1 motion-reduce:hidden" data-typed-word>
                {word.slice(0, count)}
                {active && <span className="hero-type-caret" />}
              </span>
            </span>
          );
        })}
      </h1>
    </div>
  );
}
