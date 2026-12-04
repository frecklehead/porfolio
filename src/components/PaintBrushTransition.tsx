import { useEffect, useRef } from "react";
import gsap from "gsap";

type PaintBrushTransitionProps = {
  active: boolean;
  onCovered: () => void;
  onComplete: () => void;
};

const BRUSH_STROKES = [
  { color: "#ffa51f", top: "-6%", height: "32%" },
  { color: "#c1e600", top: "16%", height: "34%" },
  { color: "#ffb3d2", top: "38%", height: "34%" },
  { color: "#00573f", top: "60%", height: "32%" },
  { color: "#fffbee", top: "-4%", height: "108%" },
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
    gsap.set(strokes, { xPercent: -115 });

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
          xPercent: 115,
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
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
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
          </svg>
        </div>
      ))}
    </div>
  );
}
