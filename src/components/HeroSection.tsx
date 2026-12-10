import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Activity,
  ArrowDownRight,
  Award,
  Cpu,
  FileCode2,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

type ConsoleTab = 'whoami' | 'sdn' | 'portrait'

const SDN_FLOW_LOGS = [
  { time: '00:04.12', flow: 'OFPT_FLOW_MOD · eth_src=00:00:00:00:01', status: 'BENIGN', score: '0.03' },
  { time: '00:08.45', flow: '25-feat extract -> CNN+LSTM(ryu_ctrl)', status: 'INSPECT', score: '0.41' },
  { time: '00:11.90', flow: 'ARP_SPOOF + SSL_STRIP signature', status: 'MITM_ALERT', score: '0.97' },
  { time: '00:12.34', flow: 'ovs-ofctl drop_port=3 (inline block)', status: 'MITIGATED', score: '5.4s' },
]

export default function HeroSection() {
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })
  const [isBlinking, setIsBlinking] = useState(false)
  const [activeTab, setActiveTab] = useState<ConsoleTab>('whoami')
  const [activeLogIndex, setActiveLogIndex] = useState(0)
  const sentinelRef = useRef<HTMLDivElement>(null)

  // Smooth cursor-tracking for optical sensor eyes
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sentinelRef.current) return
      const rect = sentinelRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + 110
      const dx = e.clientX - centerX
      const dy = e.clientY - centerY
      const angle = Math.atan2(dy, dx)
      const distance = Math.min(14, Math.hypot(dx, dy) / 28)
      setEyeOffset({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Natural periodic blink
  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsBlinking(true)
      window.setTimeout(() => setIsBlinking(false), 150)
    }, 4400)
    return () => window.clearInterval(interval)
  }, [])

  // Cycle SDN telemetry highlight
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveLogIndex((prev) => (prev + 1) % SDN_FLOW_LOGS.length)
    }, 2200)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen lg:pl-16 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
    >
      {/* LEFT PANEL: Deep Pine Architectural Typography Block */}
      <div className="relative lg:col-span-6 xl:col-span-7 bg-pine-900 text-sage-50 bg-tech-grid-dark flex flex-col justify-between px-6 sm:px-12 lg:px-14 xl:px-20 pt-28 pb-12 lg:py-24 border-b lg:border-b-0 lg:border-r border-sage-400/15">
        {/* Ambient Sage Glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-moss-600/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-12 right-12 h-64 w-64 rounded-full bg-sage-500/10 blur-3xl" />

        {/* Top Coordinate Telemetry */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex flex-wrap items-center gap-3 pt-2"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sage-400/30 bg-pine-800/80 px-3.5 py-1.5 text-xs font-mono text-sage-200">
            <Sparkles className="h-3.5 w-3.5 text-sage-300" />
            {PROFILE.status}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-sage-400">
            <span>{PROFILE.coordinates}</span>
          </span>
        </motion.div>

        {/* Main Mixed Stroke + Solid Display Typography */}
        <div className="relative z-10 my-10 lg:my-auto py-4">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="space-y-1.5"
          >
            <p className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-stroke-light select-none">
              Hi there, I&apos;m
            </p>
            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-sage-50 leading-[1.03]">
              {PROFILE.name}
            </h1>
            <p className="font-display text-2xl sm:text-4xl xl:text-[2.75rem] font-bold tracking-tight text-stroke-sage pt-1">
              {PROFILE.role}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 max-w-xl text-base sm:text-lg text-sage-200/85 leading-relaxed"
          >
            Final-year Electronics &amp; Communication Engineering student at{' '}
            <span className="text-celadon font-semibold">Pulchowk Campus</span>. I build and
            evaluate AI systems:{' '}
            <span className="text-celadon font-semibold">network-security ML</span>,
            retrieval-augmented learning tools, and real-time pose understanding · alongside
            full-stack web products.
          </motion.p>

          {/* Key Proof Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-8 grid grid-cols-3 gap-3 max-w-xl"
          >
            <div className="rounded-xl border border-sage-400/20 bg-pine-800/60 px-3.5 py-3">
              <div className="font-mono text-xs text-sage-300">IEEE TENCON &apos;26</div>
              <div className="mt-0.5 text-xs sm:text-sm font-semibold text-sage-50">
                SDN ML Paper
              </div>
            </div>
            <div className="rounded-xl border border-sage-400/20 bg-pine-800/60 px-3.5 py-3">
              <div className="font-mono text-xs text-sage-300">1st Place</div>
              <div className="mt-0.5 text-xs sm:text-sm font-semibold text-sage-50">
                Locus Hack &apos;25
              </div>
            </div>
            <div className="rounded-xl border border-sage-400/20 bg-pine-800/60 px-3.5 py-3">
              <div className="font-mono text-xs text-sage-300">Chairperson</div>
              <div className="mt-0.5 text-xs sm:text-sm font-semibold text-sage-50">
                IEEE WIE Pulchowk
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Left CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34 }}
          className="relative z-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-lg bg-sage-300 px-7 py-3.5 text-sm font-bold text-pine-950 shadow-lg shadow-black/20 transition-all duration-200 hover:bg-celadon hover:-translate-y-0.5"
          >
            <span>Reach Out To Me</span>
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-sage-400/30 bg-pine-800/60 px-5 py-3.5 text-sm font-medium text-sage-100 hover:border-sage-300/60 hover:bg-pine-800 transition-colors"
          >
            <span className="font-mono text-xs text-sage-300">@frecklehead</span>
          </a>
        </motion.div>
      </div>

      {/* RIGHT PANEL: Refined Sage-Green Interactive AI Sentinel & Console */}
      <div
        ref={sentinelRef}
        className="relative lg:col-span-6 xl:col-span-5 bg-sage-400 bg-tech-grid-sage text-pine-950 flex flex-col items-center justify-between px-6 sm:px-10 pt-16 lg:pt-28 pb-12 overflow-hidden"
      >
        {/* Subtle Architectural Corner Crosshairs */}
        <div className="pointer-events-none absolute top-24 left-6 h-4 w-4 border-t-2 border-l-2 border-pine-900/25 hidden lg:block" />
        <div className="pointer-events-none absolute top-24 right-6 h-4 w-4 border-t-2 border-r-2 border-pine-900/25 hidden lg:block" />

        {/* Interactive Sentinel Focal Unit (KINDER Optical Eyes + Edgar Laptop Console) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="relative z-10 w-full max-w-md my-auto flex flex-col items-center"
        >
          {/* Top Mint/Celadon Telemetry Visor Bar */}
          <div className="w-64 sm:w-72 rounded-md bg-celadon border border-pine-900/15 px-3.5 py-2 shadow-sm flex items-center justify-between text-[11px] font-mono font-semibold text-pine-900 mb-4">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-moss-600 animate-pulse" />
              AI_SENTINEL.v4
            </span>
            <span className="text-pine-800/70">CURSOR_TRACK: ON</span>
          </div>

          {/* Pair of Cursor-Tracking Geometric Optical Eyes */}
          <div
            onClick={() => {
              setIsBlinking(true)
              window.setTimeout(() => setIsBlinking(false), 180)
            }}
            title="Interactive optical sensors · move your cursor or click to blink"
            className="flex items-center justify-center gap-5 sm:gap-6 mb-5 cursor-pointer select-none"
          >
            {[0, 1].map((eyeIdx) => (
              <div
                key={eyeIdx}
                className="relative w-24 h-24 sm:w-28 sm:h-28 bg-sage-50 rounded-t-2xl rounded-b-[3rem] border-2 border-pine-900/15 shadow-md flex items-center justify-center overflow-hidden"
              >
                <motion.div
                  animate={{
                    x: eyeOffset.x,
                    y: eyeOffset.y,
                    scaleY: isBlinking ? 0.1 : 1,
                  }}
                  transition={{
                    x: { type: 'spring', stiffness: 260, damping: 22 },
                    y: { type: 'spring', stiffness: 260, damping: 22 },
                    scaleY: { duration: 0.08 },
                  }}
                  className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-pine-950 flex items-center justify-center"
                >
                  <span className="h-3 w-3 rounded-full border border-sage-300/60" />
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-celadon" />
                </motion.div>
              </div>
            ))}
          </div>

          {/* Interactive Engineering Console Card ("Peeking Behind the Laptop") */}
          <div className="w-full rounded-2xl bg-pine-900 text-sage-50 border border-pine-950/40 shadow-2xl overflow-hidden">
            {/* Window Chrome + Interactive Tabs */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-pine-950/80 border-b border-sage-400/15">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-sage-500/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-sage-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-celadon" />
              </div>
              <div className="flex items-center gap-1 bg-pine-900 rounded-lg p-0.5 border border-sage-400/15">
                <button
                  type="button"
                  onClick={() => setActiveTab('whoami')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                    activeTab === 'whoami'
                      ? 'bg-sage-300 text-pine-950 font-semibold'
                      : 'text-sage-300 hover:text-white'
                  }`}
                >
                  <FileCode2 className="h-3 w-3" />
                  whoami.py
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('sdn')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                    activeTab === 'sdn'
                      ? 'bg-sage-300 text-pine-950 font-semibold'
                      : 'text-sage-300 hover:text-white'
                  }`}
                >
                  <ShieldCheck className="h-3 w-3" />
                  sdn_ml
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('portrait')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                    activeTab === 'portrait'
                      ? 'bg-sage-300 text-pine-950 font-semibold'
                      : 'text-sage-300 hover:text-white'
                  }`}
                >
                  <UserCheck className="h-3 w-3" />
                  profile
                </button>
              </div>
            </div>

            {/* Tab Body */}
            <div className="p-4 sm:p-5 min-h-[196px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {activeTab === 'whoami' && (
                  <motion.div
                    key="whoami"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="font-mono text-xs leading-relaxed space-y-1.5"
                  >
                    <div className="text-sage-400"># Debug.green(whoAmI)</div>
                    <div>
                      <span className="text-sage-300">engineer</span> = {'{'}
                    </div>
                    <div className="pl-4">
                      <span className="text-celadon">&quot;focus&quot;</span>:{' '}
                      <span className="text-sage-100">
                        [&quot;SDN Security ML&quot;, &quot;RAG&quot;, &quot;PoseNet&quot;]
                      </span>
                      ,
                    </div>
                    <div className="pl-4">
                      <span className="text-celadon">&quot;stack&quot;</span>:{' '}
                      <span className="text-sage-100">
                        [&quot;Python&quot;, &quot;Next.js&quot;, &quot;Django&quot;, &quot;TF&quot;]
                      </span>
                      ,
                    </div>
                    <div className="pl-4">
                      <span className="text-celadon">&quot;fav_hex&quot;</span>:{' '}
                      <span className="px-1.5 py-0.5 rounded bg-moss-700 text-celadon">
                        &quot;#00FF00&quot;
                      </span>
                    </div>
                    <div>{'}'}</div>
                  </motion.div>
                )}

                {activeTab === 'sdn' && (
                  <motion.div
                    key="sdn"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-2 font-mono text-[11px]"
                  >
                    <div className="flex items-center justify-between text-sage-300 pb-1 border-b border-sage-400/15">
                      <span className="flex items-center gap-1.5">
                        <Activity className="h-3.5 w-3.5 text-celadon" />
                        Ryu Controller · CNN+LSTM
                      </span>
                      <span className="text-celadon">IEEE TENCON &apos;26</span>
                    </div>
                    {SDN_FLOW_LOGS.map((entry, idx) => (
                      <div
                        key={entry.time}
                        className={`flex items-center justify-between gap-2 rounded px-2 py-1 transition-colors ${
                          idx === activeLogIndex ? 'bg-pine-800 text-sage-50' : 'text-sage-300/75'
                        }`}
                      >
                        <span className="truncate">{entry.flow}</span>
                        <span
                          className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            entry.status === 'MITIGATED'
                              ? 'bg-moss-600 text-celadon'
                              : entry.status === 'MITM_ALERT'
                                ? 'bg-amber-500/20 text-amber-200'
                                : 'bg-pine-700 text-sage-200'
                          }`}
                        >
                          {entry.status}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'portrait' && (
                  <motion.div
                    key="portrait"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center gap-4"
                  >
                    <div className="relative h-24 w-24 shrink-0 rounded-full p-1 bg-gradient-to-tr from-moss-600 via-sage-300 to-celadon overflow-hidden">
                      <img
                        src="/images/whoami.png"
                        alt="Prashamsa Aryal"
                        className="h-full w-full rounded-full object-cover scale-110"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="font-display font-bold text-base text-sage-50">
                        {PROFILE.name}
                      </div>
                      <p className="text-xs text-sage-200/85 leading-relaxed">
                        ECE @ Pulchowk Campus · Building inspectable AI &amp; resilient web
                        platforms.
                      </p>
                      <div className="flex items-center gap-2 pt-0.5 text-[11px] font-mono text-celadon">
                        <Award className="h-3.5 w-3.5" />
                        <span>IEEE WIE Chair · 13+ Projects</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Bottom Right CTA + Scroll Telemetry */}
        <div className="relative z-10 w-full flex items-end justify-between pt-8">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-pine-900/75">
            <Cpu className="h-4 w-4" />
            <span>ML · SDN · RAG · FULL-STACK</span>
          </div>

          <a
            href="#projects"
            className="mx-auto sm:mx-0 inline-flex items-center gap-2.5 rounded-lg bg-pine-900 px-7 py-3.5 text-sm font-bold text-sage-50 shadow-xl shadow-pine-950/20 transition-all duration-200 hover:bg-pine-800 hover:-translate-y-0.5"
          >
            <span>See My Work</span>
            <ArrowDownRight className="h-4 w-4 text-sage-300" />
          </a>

          <div className="hidden sm:flex flex-col items-end gap-2">
            <div className="h-12 w-px bg-pine-900/35 relative overflow-hidden">
              <motion.span
                animate={{ y: [-16, 48] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                className="block h-4 w-px bg-pine-950"
              />
            </div>
            <span className="font-mono text-xs font-semibold text-pine-900/80">2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}
