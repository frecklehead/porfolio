import { useRef, useState } from 'react'
import { Ambulance, CheckCircle2, ShieldAlert, ShieldCheck } from 'lucide-react'

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="phone-frame">
      <div className="flex items-center justify-center px-4 py-2.5 font-bold text-[13px] tracking-tight border-b border-[#e5efe8]">
        <span>9:41</span>
      </div>
      <div className="flex-1 p-3.5 flex flex-col gap-2.5 overflow-hidden">{children}</div>
    </div>
  )
}

export function SdnDemo() {
  const modes = [
    {
      label: 'Normal Traffic',
      attack: false,
      score: '0.04',
      latency: '12ms flow check',
      status: 'Forwarding cleanly via OVS',
    },
    {
      label: 'ARP Poisoning',
      attack: true,
      score: '0.96',
      latency: '7s inline mitigation',
      status: 'Attacker MAC dropped on Ryu',
    },
    {
      label: 'SSL Stripping',
      attack: true,
      score: '0.93',
      latency: '11s inline mitigation',
      status: 'Port blocked · Flow isolated',
    },
  ]
  const [idx, setIdx] = useState(1)
  const current = modes[idx]

  return (
    <PhoneFrame>
      <span className="font-mono text-[11px] text-[#3d5546]">ryu controller · 25-flow lstm</span>
      <div className="rounded-xl border border-[#b8d5bf] bg-[#f5faf6] p-3 flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <span>mitm_score</span>
          <span className="font-bold">{current.score}</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#ddf2e2] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${Number(current.score) * 100}%`,
              backgroundColor: current.attack ? '#111e16' : '#2d6a4f',
            }}
          />
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold pt-1">
          {current.attack ? (
            <ShieldAlert className="w-4 h-4 shrink-0 text-[#111e16]" aria-hidden="true" />
          ) : (
            <ShieldCheck className="w-4 h-4 shrink-0 text-[#2d6a4f]" aria-hidden="true" />
          )}
          <span>{current.status}</span>
        </div>
        <span className="font-mono text-[11px] text-[#3d5546]">{current.latency}</span>
      </div>
      <div className="flex flex-col gap-2 mt-auto">
        {modes.map((m, i) => (
          <button
            key={m.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`w-full text-left rounded-xl border-[1.5px] px-3 py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
              idx === i
                ? 'bg-[#cdebd4] border-[#111e16] text-[#111e16] font-bold'
                : 'bg-white border-[#111e16] text-[#111e16] hover:bg-[#f5faf6]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </PhoneFrame>
  )
}

export function LabDemo() {
  const chems = [
    {
      name: 'Copper sulfate',
      color: '#4ea8de',
      note: 'Blue means copper(II) ions are present in solution.',
    },
    {
      name: 'Iron chloride',
      color: '#d99b26',
      note: 'Amber-rust colour. Check oxidation state.',
    },
    {
      name: 'Phenolphthalein',
      color: '#e06c9f',
      note: 'Pink indicates a basic pH above 8.2.',
    },
  ]
  const [c, setC] = useState(0)

  return (
    <PhoneFrame>
      <span className="font-mono text-[11px] text-[#3d5546]">chemistry · titration</span>
      <svg viewBox="0 0 120 120" className="flex-1 w-full rounded-xl bg-[#fafdfb]" aria-hidden="true">
        <path
          d="M30 10h60l-6 18v54c0 22-48 22-48 0V28z"
          fill="#fff"
          stroke="#111e16"
          strokeWidth="3"
        />
        <path
          d="M36 54h48v28c0 16-48 16-48 0z"
          fill={chems[c].color}
          style={{ transition: 'fill 0.3s ease' }}
        />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={50 + i * 10} cy={68 - i * 6} r="3" fill="#fff" opacity="0.75" />
        ))}
      </svg>
      <div className="flex flex-col gap-1.5">
        {chems.map((x, i) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setC(i)}
            className={`w-full text-left rounded-xl border-[1.5px] px-3 py-2 text-sm font-medium transition-colors min-h-[42px] ${
              c === i
                ? 'bg-[#cdebd4] border-[#111e16] text-[#111e16] font-bold'
                : 'bg-white border-[#111e16] text-[#111e16] hover:bg-[#f5faf6]'
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div key={c} className="animate-pop rounded-xl bg-[#ddf2e2] p-2.5 text-[13px] leading-snug">
        <strong>RAG tutor:</strong> {chems[c].note}
      </div>
    </PhoneFrame>
  )
}

export function PoseDemo() {
  const stances = [
    {
      label: 'Guard Stance',
      confidence: '97% match',
      feedback: 'Elbows tucked, balance centered. Ready.',
      armY: 46,
    },
    {
      label: 'Wrist Release',
      confidence: '94% match',
      feedback: 'Pivot toward thumb gap · clean break.',
      armY: 32,
    },
    {
      label: 'SOS Alert',
      confidence: 'Live GPS sent',
      feedback: 'Emergency contacts notified with location.',
      armY: 22,
    },
  ]
  const [s, setS] = useState(0)

  return (
    <PhoneFrame>
      <span className="font-mono text-[11px] text-[#3d5546]">posenet + lstm · 30fps</span>
      <div className="flex-1 rounded-xl border border-[#b8d5bf] bg-[#f5faf6] flex flex-col items-center justify-center p-2">
        <svg viewBox="0 0 120 110" className="w-32 h-28" aria-hidden="true">
          <circle cx="60" cy="20" r="10" fill="#cdebd4" stroke="#111e16" strokeWidth="2.5" />
          <line x1="60" y1="30" x2="60" y2="68" stroke="#111e16" strokeWidth="3" strokeLinecap="round" />
          <line
            x1="60"
            y1="42"
            x2="32"
            y2={stances[s].armY}
            stroke="#2d6a4f"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="60"
            y1="42"
            x2="88"
            y2={stances[s].armY}
            stroke="#2d6a4f"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line x1="60" y1="68" x2="42" y2="98" stroke="#111e16" strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="68" x2="78" y2="98" stroke="#111e16" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy={stances[s].armY} r="4" fill="#111e16" />
          <circle cx="88" cy={stances[s].armY} r="4" fill="#111e16" />
        </svg>
        <span className="font-mono text-xs font-semibold text-[#2d6a4f]">{stances[s].confidence}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        {stances.map((st, i) => (
          <button
            key={st.label}
            type="button"
            onClick={() => setS(i)}
            className={`w-full text-left rounded-xl border-[1.5px] px-3 py-2 text-sm font-medium transition-colors min-h-[42px] ${
              s === i
                ? 'bg-[#cdebd4] border-[#111e16] text-[#111e16] font-bold'
                : 'bg-white border-[#111e16] text-[#111e16] hover:bg-[#f5faf6]'
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>
      <div key={s} className="animate-pop rounded-xl bg-[#ddf2e2] p-2.5 text-[13px] leading-snug">
        {stances[s].feedback}
      </div>
    </PhoneFrame>
  )
}

export function OcrDemo() {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'done'>('idle')
  const run = () => {
    setStatus('scanning')
    window.setTimeout(() => setStatus('done'), 900)
  }

  return (
    <PhoneFrame>
      <span className="font-mono text-[11px] text-[#3d5546]">student verification · ocr</span>
      <div className="rounded-xl border border-[#b8d5bf] bg-[#f5faf6] p-3.5 text-[13px] font-mono leading-relaxed">
        <div className="font-bold text-[#111e16]">PULCHOWK CAMPUS · ID</div>
        <div className="text-[#3d5546] mt-1">Name: ████████</div>
        <div className="text-[#3d5546]">Valid: 2026/27</div>
      </div>
      <button
        type="button"
        onClick={run}
        className="w-full rounded-xl border-[1.5px] border-[#111e16] bg-[#cdebd4] hover:bg-[#9fd8ae] text-[#111e16] font-bold px-3 py-3 text-sm transition-colors min-h-[44px]"
      >
        {status === 'scanning' ? 'Reading text…' : 'Scan ID'}
      </button>
      {status === 'done' && (
        <div className="animate-pop rounded-xl bg-[#ddf2e2] border border-[#2d6a4f] p-3 text-[13px] flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#2d6a4f] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <strong>Verified student</strong>
            <div className="text-[#3d5546]">Perks unlocked: 12 campus deals.</div>
          </div>
        </div>
      )}
    </PhoneFrame>
  )
}

export function IntDemo() {
  const qs = [
    'Tell me about yourself',
    'Why this engineering role?',
    'Describe a hard bug you fixed',
  ]
  const fb = [
    'Clear opener. Add one measurable outcome.',
    'Good alignment. Tie it to the team’s stack.',
    'Strong debugging story. Mention what you’d prevent next time.',
  ]
  const [i, setI] = useState<number | null>(0)

  return (
    <PhoneFrame>
      <span className="font-mono text-[11px] text-[#3d5546]">mock interview · speech ai</span>
      <div className="flex flex-col gap-2">
        {qs.map((q, n) => (
          <button
            key={q}
            type="button"
            onClick={() => setI(n)}
            className={`w-full text-left rounded-xl border-[1.5px] px-3 py-2.5 text-sm font-medium transition-colors min-h-[44px] ${
              i === n
                ? 'bg-[#cdebd4] border-[#111e16] text-[#111e16] font-bold'
                : 'bg-white border-[#111e16] text-[#111e16] hover:bg-[#f5faf6]'
            }`}
          >
            {q}
          </button>
        ))}
      </div>
      {i !== null && (
        <div key={i} className="animate-pop mt-auto rounded-xl bg-[#ddf2e2] p-3 text-[13px] leading-snug">
          <strong>Score {7 + i}/10.</strong> {fb[i]}
        </div>
      )}
    </PhoneFrame>
  )
}

export function AmbDemo() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [p, setP] = useState({ x: 72, y: 28 })

  const updatePin = (clientX: number, clientY: number) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const clamp = (v: number) => Math.min(92, Math.max(8, v))
    setP({
      x: clamp(((clientX - r.left) / r.width) * 100),
      y: clamp(((clientY - r.top) / r.height) * 100),
    })
  }

  const km = (Math.hypot(p.x - 22, p.y - 74) / 12).toFixed(1)

  return (
    <PhoneFrame>
      <span className="font-mono text-[11px] text-[#3d5546]">nearest ambulance · drag pin</span>
      <div
        ref={ref}
        className="phone-grid-bg relative flex-1 rounded-xl border border-[#b8d5bf] overflow-hidden select-none cursor-crosshair"
        onPointerDown={(e) => updatePin(e.clientX, e.clientY)}
        onPointerMove={(e) => e.buttons && updatePin(e.clientX, e.clientY)}
        aria-label="Interactive dispatch map. Click or drag to move patient pin."
      >
        <div
          className="absolute w-8 h-8 -ml-4 -mt-4 rounded-full bg-white border-2 border-[#111e16] grid place-items-center"
          style={{ left: '22%', top: '74%' }}
          title="Ambulance unit"
        >
          <Ambulance className="w-4 h-4 text-[#111e16]" aria-hidden="true" />
        </div>
        <div
          className="absolute w-6 h-6 -ml-3 -mt-3 rounded-full bg-[#2d6a4f] border-2 border-[#111e16] shadow-[0_0_0_6px_rgba(159,216,174,0.55)] cursor-grab"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        />
      </div>
      <div className="flex items-baseline justify-between pt-1">
        <div className="text-2xl font-extrabold tracking-tight">{Math.round(Number(km) * 2.5) + 2} min</div>
        <span className="font-mono text-xs text-[#3d5546]">{km} km away</span>
      </div>
    </PhoneFrame>
  )
}

export function MlDemo() {
  const [pts, setPts] = useState<number[][]>([
    [38, 152],
    [88, 124],
    [142, 98],
    [204, 58],
  ])

  const addPoint = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 250
    const y = ((e.clientY - r.top) / r.height) * 200
    setPts((prev) => [...prev, [x, y]])
  }

  const n = pts.length
  const sx = pts.reduce((s, p) => s + p[0], 0)
  const sy = pts.reduce((s, p) => s + p[1], 0)
  const sxy = pts.reduce((s, p) => s + p[0] * p[1], 0)
  const sxx = pts.reduce((s, p) => s + p[0] * p[0], 0)
  const denom = n * sxx - sx * sx || 1
  const m = (n * sxy - sx * sy) / denom
  const b = (sy - m * sx) / n

  return (
    <PhoneFrame>
      <span className="font-mono text-[11px] text-[#3d5546]">linear regression · tap to plot</span>
      <svg
        viewBox="0 0 250 200"
        onPointerDown={addPoint}
        className="flex-1 w-full rounded-xl border border-[#b8d5bf] bg-[#fafdfb] cursor-crosshair"
        role="img"
        aria-label="Interactive scatter plot. Click to add data points and refit the regression line."
      >
        <line x1="15" y1={m * 15 + b} x2="235" y2={m * 235 + b} stroke="#2d6a4f" strokeWidth="3" />
        {pts.map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r="5.5" fill="#111e16" />
        ))}
      </svg>
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-[#3d5546]">{n} points · y = mx + b</span>
        <button
          type="button"
          onClick={() => setPts([[40, 150], [200, 60]])}
          className="rounded-lg border border-[#111e16] px-2.5 py-1 text-xs font-semibold hover:bg-[#cdebd4]"
        >
          Reset
        </button>
      </div>
    </PhoneFrame>
  )
}
