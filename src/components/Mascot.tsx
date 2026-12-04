import { useRef, useState } from 'react'

export interface MascotLook {
  name: string
  hair: string
  top: string
  collar: string
}

export const MASCOT_LOOKS: MascotLook[] = [
  { name: 'Sage', hair: '#111e16', top: '#cdebd4', collar: '#2d6a4f' },
  { name: 'Mint', hair: '#1b4332', top: '#9fd8ae', collar: '#111e16' },
  { name: 'Forest', hair: '#2d6a4f', top: '#ddf2e2', collar: '#111e16' },
  { name: 'Matcha', hair: '#111e16', top: '#b8e0b8', collar: '#3a7d44' },
]

interface MascotProps {
  line: string
  spin: boolean
  look: MascotLook
  onSay: (text: string, durationMs?: number) => void
}

export default function Mascot({ line, spin, look, onSay }: MascotProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  const [lift, setLift] = useState(false)
  const offset = useRef({ x: 0, y: 0 })

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    offset.current = { x: e.clientX - r.left, y: e.clientY - r.top }
    e.currentTarget.setPointerCapture(e.pointerId)
    setLift(true)
    onSay('Whee! Put me down gently.', 2200)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lift) return
    setPos({
      x: Math.max(8, Math.min(window.innerWidth - 120, e.clientX - offset.current.x)),
      y: Math.max(8, Math.min(window.innerHeight - 120, e.clientY - offset.current.y)),
    })
  }

  const handlePointerUp = () => setLift(false)

  return (
    <div
      className={`mascot-wrap fixed right-4 bottom-4 z-30 select-none touch-none ${
        lift ? 'cursor-grabbing scale-110 -rotate-6' : 'cursor-grab mascot-bob'
      } ${spin ? 'mascot-spin' : ''}`}
      style={pos ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto' } : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="img"
      aria-label="Pra's pixel mascot. Drag to move."
    >
      <div
        className="absolute right-[86px] bottom-[88px] sm:right-[104px] sm:bottom-[104px] w-max max-w-[210px] sm:max-w-[240px] bg-white text-[#111e16] border-2 border-[#111e16] rounded-[18px_18px_4px_18px] px-3.5 py-2.5 text-[13px] sm:text-[14px] font-medium leading-snug shadow-[4px_4px_0_#111e16]"
        aria-live="polite"
      >
        {line}
      </div>
      <div
        className="w-[84px] h-[84px] sm:w-[104px] sm:h-[104px] rounded-full overflow-hidden border-[3px] border-[#111e16] p-1 shadow-[4px_4px_0_#111e16]"
        style={{ backgroundColor: look.top }}
      >
        <div className="w-full h-full rounded-full overflow-hidden border border-[#111e16]">
          <img
            src="/images/pixel-mascot-exact.png"
            alt=""
            draggable={false}
            className="w-full h-full object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
      </div>
    </div>
  )
}
