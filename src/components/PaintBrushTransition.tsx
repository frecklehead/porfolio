import { useEffect, useRef } from "react";
import gsap from "gsap";

type PaintBrushTransitionProps = {
  active: boolean;
  onCovered: () => void;
  onComplete: () => void;
};

const BRUSH_STROKES = [
  { color: "#e8eedb", top: "-9%", height: "41%" },
  { color: "#c2f000", top: "18%", height: "41%" },
  { color: "#f5a38e", top: "46%", height: "40%" },
  { color: "#18513d", top: "73%", height: "40%" },
];

export default function PaintBrushTransition({
  active,
  onCovered,
  onComplete,
}: PaintBrushTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const onCoveredRef = useRef(onCovered);
  const onCompleteRef = useRef(onComplete);

  onCoveredRef.current = onCovered;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!active) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onCoveredRef.current();
      onCompleteRef.current();
      return;
    }

    const el = overlayRef.current;
    if (!el) return;

    const strokes = el.querySelectorAll<HTMLElement>("[data-brush-stroke]");
    gsap.set(strokes, { xPercent: (i) => i % 2 ? 115 : -115 });

    const tl = gsap.timeline({
      onComplete: () => {
        onCompleteRef.current();
      },
    });

    tl.to(strokes, {
      xPercent: 0,
      duration: 0.56,
      stagger: 0.065,
      ease: "power3.inOut",
    })
      .add(() => {
        onCoveredRef.current();
      })
      .to(
        strokes,
        {
          xPercent: (i) => i % 2 ? -115 : 115,
          duration: 0.54,
          stagger: 0.055,
          ease: "power3.in",
        },
        "+=0.06",
      );

    return () => {
      tl.kill();
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[150] overflow-hidden"
    >
      {BRUSH_STROKES.map((stroke, index) => (
        <div
          key={index}
          data-brush-stroke
          style={{ top: stroke.top, height: stroke.height }}
          className="absolute inset-x-[-10%] will-change-transform"
        >
          <svg
            viewBox="0 0 1200 240"
            preserveAspectRatio="none"
            className="h-full w-full"
            fill={stroke.color}
          >
            <path d="M55,14 C180,4 420,10 720,4 C960,0 1105,8 1175,18 C1195,46 1168,68 1192,98 C1176,128 1198,162 1170,192 C1185,212 1160,230 1130,234 C860,228 520,238 220,232 C110,230 45,236 18,220 C36,192 6,164 28,136 C8,108 32,76 14,48 C28,28 38,18 55,14 Z" />
            {Array.from({ length: 22 }, (_, bristle) => {
              const y = 12 + bristle * 10;
              const tip = 7 + (bristle * 17 + index * 11) % 33;
              return <g key={bristle} fill="none">
                <path d={`M${tip} ${y} Q560 ${y - 15} ${1200 - tip} ${y - 4}`} stroke={stroke.color} strokeWidth="8" />
                <path d={`M${tip + 25} ${y} Q480 ${y - 12} ${1100 - tip} ${y - 3}`} stroke="#fffbee" opacity=".16" strokeWidth={bristle % 3 === 0 ? 1.8 : .7} />
              </g>;
            })}
          </svg>
        </div>
      ))}
    </div>
  );
}
