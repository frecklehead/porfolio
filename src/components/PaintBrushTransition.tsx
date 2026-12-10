import { useEffect, useRef } from "react";

type PaintBrushTransitionProps = {
  active: boolean;
  compact?: boolean;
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
  compact = false,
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
    const duration = compact ? 240 : 550;
    const stagger = compact ? 24 : 60;
    let cancelled = false;
    const animations: Animation[] = [];
    const sweep = (outgoing: boolean) => Promise.all(Array.from(strokes, (stroke, i) => {
      const outside = "translateX(" + ((i % 2 ? 115 : -115) * (outgoing ? -1 : 1)) + "%)";
      const frames = [{ transform: outside }, { transform: "translateX(0%)" }];
      const animation = stroke.animate(outgoing ? frames.reverse() : frames, {
        duration, delay: i * stagger, fill: "both",
        easing: outgoing ? "cubic-bezier(.64,0,.78,0)" : "cubic-bezier(.65,0,.35,1)",
      });
      animations.push(animation);
      return animation.finished;
    }));

    void (async () => {
      try {
        await sweep(false);
        if (cancelled) return;
        onCoveredRef.current();
        await sweep(true);
        if (!cancelled) onCompleteRef.current();
      } catch (error) {
        if (!cancelled) throw error;
      }
    })();
    return () => {
      cancelled = true;
      animations.forEach(animation => animation.cancel());
    };
  }, [active, compact]);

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
            {Array.from({ length: compact ? 8 : 22 }, (_, bristle) => {
              const y = 12 + bristle * (compact ? 29 : 10);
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
