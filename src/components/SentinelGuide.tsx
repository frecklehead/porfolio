import { useEffect, useRef, useState } from 'react'
import { MessageSquare, X } from 'lucide-react'

interface SentinelGuideProps {
  activeSection: string
}

const SCENE_LINES: Record<string, string> = {
  home: "Hi, I'm Pra's sentinel. Scroll down to explore SDN, RAG & 3D builds.",
  projects: 'Filter by domain or open any video demo to inspect the build.',
  skills: 'Click any stack chip to highlight the projects shipped with it.',
  achievements: 'SDN research accepted at IEEE TENCON, Locus Hack-a-Week 1st place & IEEE Xtreme.',
  volunteering: 'Leading IEEE WIE Pulchowk & CYBERSHIKSHIT security literacy.',
  about: 'Switch chapters to read field notes beyond the repository.',
  blog: 'Technical breakdowns on Transformers, tuning & ML pipelines.',
  contact: 'Click the email pill to copy in one tap, or send a direct note.',
}

export default function SentinelGuide({ activeSection }: SentinelGuideProps) {
  const [open, setOpen] = useState(true)
  const [pupil, setPupil] = useState({ x: 0, y: 0 })
  const sentinelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!sentinelRef.current) return
      const rect = sentinelRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx)
      const dist = Math.min(4.5, Math.hypot(e.clientX - cx, e.clientY - cy) / 45)
      setPupil({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const line = SCENE_LINES[activeSection] ?? SCENE_LINES.home

  return (
    <div className="fixed bottom-5 right-5 z-40 hidden sm:flex items-end gap-3 pointer-events-none">
      {open && (
        <div className="pointer-events-auto max-w-[230px] rounded-2xl rounded-br-sm border border-pine-900/20 bg-sage-50/95 backdrop-blur-md px-3.5 py-2.5 text-xs text-pine-950 shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <p className="leading-relaxed font-medium">{line}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Hide sentinel message"
              className="text-pine-900/50 hover:text-pine-950 shrink-0 mt-0.5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <button
        ref={sentinelRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Minimize sentinel guide' : 'Open sentinel guide'}
        title="Sentinel Guide"
        className="pointer-events-auto group relative flex h-13 w-13 items-center justify-center rounded-2xl border border-celadon/40 bg-pine-900 text-celadon shadow-xl transition-transform hover:scale-105 cursor-pointer"
      >
        {/* Optical Sensor Eye */}
        <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
          <rect x="4" y="8" width="28" height="20" rx="8" fill="#182920" stroke="#93af97" strokeWidth="1.4" />
          <circle cx="18" cy="18" r="6.5" fill="#0c1510" stroke="#d4ead7" strokeWidth="1.2" />
          <circle
            cx={18 + pupil.x}
            cy={18 + pupil.y}
            r="2.8"
            fill="#d4ead7"
          />
        </svg>
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-celadon text-pine-950">
            <MessageSquare className="h-2.5 w-2.5" />
          </span>
        )}
      </button>
    </div>
  )
}
