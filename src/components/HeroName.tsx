import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

const NAME = ["Prashamsa", "Aryal"];
const FULL_NAME = NAME.join(" ");

export default function HeroName({ ready }: { ready: boolean }) {
  const [letters, setLetters] = useState(0);
  const [replay, setReplay] = useState(0);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!ready) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches && replay === 0) {
      setLetters(FULL_NAME.length);
      return;
    }

    const context = replay > 0 ? audio.current : null;
    const click = context?.createBuffer(1, Math.round(context.sampleRate * 0.055), context.sampleRate);
    if (click) {
      const samples = click.getChannelData(0);
      for (let sample = 0; sample < samples.length; sample += 1) {
        samples[sample] = (Math.random() * 2 - 1) * Math.exp(-8 * sample / samples.length);
      }
    }

    let typed = 0;
    let timer = 0;
    if (!reducedMotion.matches) setLetters(0);

    const typeNext = () => {
      typed += 1;
      if (!reducedMotion.matches) setLetters(typed);

      if (context?.state === "running" && click && FULL_NAME[typed - 1] !== " ") {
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
        timer = window.setTimeout(typeNext, FULL_NAME[typed - 1] === " " ? 145 : 82);
      }
    };

    timer = window.setTimeout(typeNext, replay ? 60 : 420);
    return () => window.clearTimeout(timer);
  }, [ready, replay]);

  useEffect(() => () => {
    if (audio.current) void audio.current.close().catch(() => {});
    audio.current = null;
  }, []);

  const replayWithSound = async () => {
    try {
      audio.current ??= new AudioContext();
      await audio.current.resume();
    } catch {
      // The visual replay is available when audio is unavailable.
    }
    setReplay((count) => count + 1);
  };

  return (
    <div data-hero-rise className="min-w-0">
      <h1 className="flex flex-wrap items-baseline gap-x-[0.22em] font-oswald text-[clamp(2.55rem,10vw,4.6rem)] font-semibold uppercase leading-[0.98] tracking-[-0.025em] md:text-[clamp(3.4rem,7vw,6.75rem)]">
        <span className="sr-only">{FULL_NAME}</span>
        {NAME.map((word, index) => {
          const start = index === 0 ? 0 : NAME[0].length + 1;
          const count = Math.max(0, Math.min(word.length, letters - start));
          const active = letters >= start && (index === NAME.length - 1 || count < word.length);
          return (
            <span key={word} aria-hidden="true" className="relative inline-grid whitespace-nowrap">
              <span className="invisible col-start-1 row-start-1 motion-reduce:visible">{word}</span>
              <span className="col-start-1 row-start-1 motion-reduce:hidden">
                {word.slice(0, count)}
                {active && <span className="hero-type-caret" />}
              </span>
            </span>
          );
        })}
      </h1>
      <button
        type="button"
        onClick={() => void replayWithSound()}
        className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/45 px-3.5 text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-lime"
      >
        <Volume2 className="h-4 w-4" aria-hidden="true" />
        Replay with sound
      </button>
    </div>
  );
}
