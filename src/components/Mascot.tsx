import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Coffee, Heart, Laptop, Sparkles } from "lucide-react";
import SproutMascot from "./SproutMascot";

export interface MascotLook {
  name: string;
  dressFilter?: string;
}

export const MASCOT_LOOKS: MascotLook[] = [
  { name: "Sage" },
  { name: "Mint", dressFilter: "hue-rotate(38deg) saturate(.8)" },
  { name: "Forest", dressFilter: "hue-rotate(68deg) saturate(.75) brightness(.93)" },
  { name: "Matcha", dressFilter: "hue-rotate(24deg) saturate(1.35)" },
];

const PROJECT_SCENES = [
  "sdn-mitm-detector",
  "labsathi",
  "rakshya-kawach",
  "eduperks",
  "prepify",
  "esewa-wwf",
  "sambridha-kisan",
  "ambulance-booking",
  "ml-from-scratch",
  "projects",
  "more",
];

interface MascotProps {
  line: string;
  spin: boolean;
  look: MascotLook;
  scene: string;
  wide: boolean;
  onSay: (text: string, durationMs?: number) => void;
}

export default function Mascot({ line, spin, look, scene, wide, onSay }: MascotProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [lift, setLift] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const offset = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const resetPosition = () => setPos(null);
    window.addEventListener("resize", resetPosition);
    return () => window.removeEventListener("resize", resetPosition);
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!wide || !event.isPrimary || event.button !== 0) return;
    const box = event.currentTarget.getBoundingClientRect();
    offset.current = {
      x: event.clientX - box.left,
      y: event.clientY - box.top,
      startX: event.clientX,
      startY: event.clientY,
    };
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!offset.current || !event.isPrimary) return;
    const { x, y, startX, startY } = offset.current;
    if (!dragged.current && Math.hypot(event.clientX - startX, event.clientY - startY) < 5) return;
    if (!dragged.current) {
      dragged.current = true;
      setLift(true);
      onSay("Whee! Put me down gently.", 2200);
    }
    setPos({
      x: Math.max(10, Math.min(window.innerWidth - event.currentTarget.offsetWidth - 10, event.clientX - x)),
      y: Math.max(10, Math.min(window.innerHeight - event.currentTarget.offsetHeight - 10, event.clientY - y)),
    });
  };

  const handlePointerUp = () => {
    offset.current = null;
    setLift(false);
  };

  const Prop = scene === "hero" ? Coffee : scene === "contact" ? Heart :
    scene === "skills" ? Sparkles : PROJECT_SCENES.includes(scene) ? Laptop : null;
  const showBubble = wide || chatOpen || spin;

  return (
    <div
      className="fixed right-3 bottom-3 z-30 select-none md:right-5 md:bottom-5"
      style={pos ? { left: pos.x, top: pos.y, right: "auto", bottom: "auto" } : undefined}
    >
      {showBubble && (
        <div
          key={line}
          id="mascot-message"
          className="mascot-bubble pointer-events-none absolute right-1 bottom-full mb-1 w-max max-w-[12rem] rounded-2xl rounded-br-sm border border-[#315342]/25 bg-[#fffdf3] px-3 py-2 text-xs font-semibold leading-snug text-[#17382b] shadow-md md:right-18 md:bottom-[74%] md:max-w-[13rem] md:text-sm"
          style={pos ? {
            left: Math.max(8 - pos.x, Math.min(0, window.innerWidth - pos.x - 220)),
            right: "auto",
            ...(pos.y < 110 && { top: "100%", bottom: "auto" }),
          } : undefined}
        >
          {line}
        </div>
      )}
      <button
        type="button"
        aria-label="Say hello to the mascot"
        aria-describedby={showBubble ? "mascot-message" : undefined}
        aria-expanded={wide ? undefined : showBubble}
        className={`relative block w-14 cursor-pointer rounded-full md:w-26 md:touch-none ${lift ? "md:cursor-grabbing" : "md:cursor-grab"}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        onClick={(event) => {
          if (event.detail > 0 && dragged.current) {
            dragged.current = false;
            return;
          }
          if (!wide) setChatOpen((open) => !open);
          else onSay("Hi! Happy to see you.", 2200);
        }}
      >
        <span className={`mascot-wrap block ${lift ? "motion-safe:-rotate-6 motion-safe:scale-105" : spin ? "mascot-spin" : "mascot-bob"}`}>
          <SproutMascot dressFilter={look.dressFilter} />
          {Prop && (
            <span className="mascot-prop-bob pointer-events-none absolute right-0 bottom-0 hidden rounded-full border border-[#315342]/20 bg-[#fffdf3] p-1.5 text-[#315342] shadow-sm md:block">
              <Prop className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
