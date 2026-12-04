import { useRef, useState } from "react";
import { MatchaCup, PixelHeart, PixelLaptop, PixelThought } from "./MascotProps";
import PixelMascotSvg from "./PixelMascotSvg";

export interface MascotLook {
  name: string;
  dressFilter?: string;
}

export const MASCOT_LOOKS: MascotLook[] = [
  { name: "Sage", dressFilter: undefined },
  { name: "Mint", dressFilter: "saturate(0.74) brightness(1.08)" },
  { name: "Forest", dressFilter: "saturate(1.12) brightness(0.78)" },
  { name: "Matcha", dressFilter: "saturate(1.28) brightness(0.98)" },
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
  onSay: (text: string, durationMs?: number) => void;
}

export default function Mascot({ line, spin, look, scene, onSay }: MascotProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [lift, setLift] = useState(false);
  const [hovered, setHovered] = useState(false);
  const offset = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    offset.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    e.currentTarget.setPointerCapture(e.pointerId);
    setLift(true);
    onSay("Whee! Put me down gently.", 2200);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lift) return;
    setPos({
      x: Math.max(8, Math.min(window.innerWidth - 140, e.clientX - offset.current.x)),
      y: Math.max(8, Math.min(window.innerHeight - 140, e.clientY - offset.current.y)),
    });
  };

  const handlePointerUp = () => setLift(false);

  const isProjectScene = PROJECT_SCENES.includes(scene);

  return (
    <div
      className={`mascot-wrap fixed right-4 bottom-4 z-30 select-none touch-none ${
        lift
          ? "cursor-grabbing scale-110 -rotate-6"
          : `cursor-grab ${spin ? "mascot-spin" : hovered ? "mascot-sway" : "mascot-bob"}`
      }`}
      style={pos ? { left: pos.x, top: pos.y, right: "auto", bottom: "auto" } : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerEnter={() => {
        setHovered(true);
        if (!lift) onSay("Hiii! ✨", 1500);
      }}
      onPointerLeave={() => setHovered(false)}
      role="img"
      aria-label={`Pra's pixel mascot. ${line} Drag to move.`}
    >
      <div
        key={line}
        className="mascot-bubble absolute right-[76px] bottom-[86px] sm:right-[98px] sm:bottom-[110px] w-max max-w-[210px] sm:max-w-[240px] bg-white text-[#111e16] border-2 border-[#111e16] rounded-[18px_18px_4px_18px] px-3.5 py-2.5 text-[13px] sm:text-[14px] font-medium leading-snug shadow-[4px_4px_0_#111e16]"
        aria-live="polite"
      >
        {line}
      </div>

      <div className="relative w-[96px] sm:w-[124px]">
        <PixelMascotSvg
          className="h-auto w-full drop-shadow-[4px_4px_0_#111e16]"
          dressFilter={look.dressFilter}
        />

        {scene === "hero" && (
          <MatchaCup className="mascot-prop mascot-prop-bob absolute -right-3 bottom-1 w-6 sm:w-7" />
        )}
        {isProjectScene && (
          <PixelLaptop className="mascot-prop mascot-prop-bob absolute -right-3 bottom-1 w-8 sm:w-9" />
        )}
        {scene === "contact" && (
          <PixelHeart className="mascot-prop mascot-prop-pop absolute -right-2 top-[18%] text-2xl text-[#d58f91]" />
        )}
        {scene === "skills" && (
          <PixelThought className="mascot-prop mascot-prop-pop absolute -right-2 top-[16%] text-2xl text-[#729c7b]" />
        )}

        <span aria-hidden="true" className="mascot-sparkle mascot-sparkle-one">
          ✦
        </span>
        <span aria-hidden="true" className="mascot-sparkle mascot-sparkle-two">
          ✧
        </span>
      </div>
    </div>
  );
}
