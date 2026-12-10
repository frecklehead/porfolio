import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ExternalLink,
  Layers,
  Play,
  Search,
  ShieldAlert,
  Sparkles,
  Video,
  X,
} from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { PROJECTS, type Project } from '../data/portfolioData'

type FilterKey = 'All' | 'AI & ML' | 'Security & Systems' | 'Full-Stack' | 'Demos'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'All', label: 'All Work' },
  { key: 'AI & ML', label: 'AI & ML' },
  { key: 'Security & Systems', label: 'Security & SDN' },
  { key: 'Full-Stack', label: 'Full-Stack' },
  { key: 'Demos', label: 'Video Demos' },
]

function ProjectSchematic({ type }: { type: NonNullable<Project['schematicType']> }) {
  if (type === 'sdn') {
    return (
      <div className="relative h-full w-full bg-pine-900 p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-sage-300">
          <span className="inline-flex items-center gap-1.5 text-celadon">
            <ShieldAlert className="h-3.5 w-3.5" />
            RYU_CONTROLLER :: 25_FLOW_FEATURES
          </span>
          <span>IEEE TENCON 2026</span>
        </div>

        <svg viewBox="0 0 320 100" className="relative z-10 w-full h-24 my-auto">
          {/* Nodes */}
          <rect x="8" y="32" width="64" height="36" rx="6" fill="#182920" stroke="#93af97" strokeWidth="1.2" />
          <text x="40" y="48" textAnchor="middle" fill="#e5efe5" fontSize="8" fontFamily="JetBrains Mono">
            OpenFlow
          </text>
          <text x="40" y="59" textAnchor="middle" fill="#93af97" fontSize="7" fontFamily="JetBrains Mono">
            OVS Switch
          </text>

          <line x1="72" y1="50" x2="118" y2="50" stroke="#93af97" strokeWidth="1.2" strokeDasharray="3 3" />

          <rect x="118" y="22" width="86" height="56" rx="8" fill="#22392d" stroke="#cfe0d0" strokeWidth="1.4" />
          <text x="161" y="45" textAnchor="middle" fill="#d4ead7" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono">
            CNN + LSTM
          </text>
          <text x="161" y="58" textAnchor="middle" fill="#b2c8b4" fontSize="7" fontFamily="JetBrains Mono">
            ARP / SSL / DNS
          </text>
          <text x="161" y="69" textAnchor="middle" fill="#93af97" fontSize="6.5" fontFamily="JetBrains Mono">
            5–20s detection
          </text>

          <line x1="204" y1="50" x2="246" y2="50" stroke="#cfe0d0" strokeWidth="1.3" />

          <rect x="246" y="32" width="66" height="36" rx="6" fill="#2d4f3e" stroke="#d4ead7" strokeWidth="1.2" />
          <text x="279" y="48" textAnchor="middle" fill="#f3f7f2" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
            INLINE
          </text>
          <text x="279" y="59" textAnchor="middle" fill="#d4ead7" fontSize="7" fontFamily="JetBrains Mono">
            DROP PORT
          </text>
        </svg>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-sage-400">
          <span>Mininet Live Testbed</span>
          <span className="text-celadon">MITM Blocked Inline</span>
        </div>
      </div>
    )
  }

  if (type === 'flutter-ai') {
    return (
      <div className="relative h-full w-full bg-pine-900 p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-sage-300">
          <span>ESEWA × WWF HACKATHON</span>
          <span className="text-celadon">DOCKER + FLUTTER</span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2 my-auto">
          {[
            { label: 'Flutter UI', sub: 'Cross-Platform' },
            { label: 'Fast Python', sub: 'Dockerized API' },
            { label: 'Real-Time AI', sub: 'Live Inference' },
          ].map((node) => (
            <div
              key={node.label}
              className="rounded-lg border border-sage-400/25 bg-pine-800/90 p-2.5 text-center"
            >
              <div className="font-mono text-[11px] font-semibold text-celadon">{node.label}</div>
              <div className="text-[10px] text-sage-300 mt-0.5">{node.sub}</div>
            </div>
          ))}
        </div>
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-sage-400">
          <span>48-Hour Sprint</span>
          <span>Containerized Pipeline</span>
        </div>
      </div>
    )
  }

  if (type === 'agritech') {
    return (
      <div className="relative h-full w-full bg-pine-900 p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-sage-300">
          <span>SAMBRIDHA KISAN · SIC AI</span>
          <span className="text-celadon">NPK + SOIL + PRICE</span>
        </div>
        <div className="relative z-10 space-y-2 my-auto">
          {[
            { name: 'Soil Nutrient & Rainfall Fit', pct: '94%' },
            { name: 'Regional Market Price Trend', pct: '86%' },
            { name: 'Seasonal Crop Yield Forecast', pct: '91%' },
          ].map((bar) => (
            <div key={bar.name} className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-sage-200">
                <span>{bar.name}</span>
                <span className="text-celadon">{bar.pct}</span>
              </div>
              <div className="h-1.5 rounded-full bg-pine-800 overflow-hidden">
                <div className="h-full rounded-full bg-sage-300" style={{ width: bar.pct }} />
              </div>
            </div>
          ))}
        </div>
        <div className="relative z-10 text-[10px] font-mono text-sage-400">
          Samsung Innovation Campus · AgriTech ML
        </div>
      </div>
    )
  }

  if (type === 'ml-scratch') {
    return (
      <div className="relative h-full w-full bg-pine-900 p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative z-10 flex justify-between text-[10px] font-mono text-sage-300">
          <span>PURE NUMPY · ZERO FRAMEWORKS</span>
          <span className="text-celadon">∇L(θ)</span>
        </div>
        <svg viewBox="0 0 280 84" className="relative z-10 w-full h-20 my-auto">
          <path
            d="M 12 72 Q 70 68, 115 40 T 268 14"
            fill="none"
            stroke="#b2c8b4"
            strokeWidth="2"
          />
          {[
            [28, 66],
            [64, 58],
            [98, 47],
            [138, 34],
            [184, 24],
            [232, 17],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#d4ead7" />
          ))}
        </svg>
        <div className="relative z-10 flex justify-between text-[10px] font-mono text-sage-400">
          <span>LinReg · LogReg · MLP · K-Means</span>
          <span>Matrix Calculus</span>
        </div>
      </div>
    )
  }

  if (type === 'eclipses') {
    return (
      <div className="relative h-full w-full bg-pine-900 p-5 flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid-dark opacity-70" />
        <div className="relative z-10 flex justify-between text-[10px] font-mono text-sage-300">
          <span>NASA SPACE APPS</span>
          <span className="text-celadon">THREE.JS + FLIPBOOK</span>
        </div>
        <div className="relative z-10 my-auto flex items-center justify-center py-2">
          <div className="relative h-16 w-16 rounded-full bg-celadon/90 shadow-[0_0_30px_rgba(212,234,215,0.45)]">
            <div className="absolute top-1 left-2.5 h-14 w-14 rounded-full bg-pine-950" />
          </div>
        </div>
        <div className="relative z-10 flex justify-between text-[10px] font-mono text-sage-400">
          <span>Orbital Geometry</span>
          <span>Interactive Kids EdTech</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full bg-pine-900 p-5 flex flex-col justify-between overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-dark opacity-70" />
      <div className="relative z-10 flex justify-between text-[10px] font-mono text-sage-300">
        <span>10,000+ TITLES · COSINE SIMILARITY</span>
        <span className="text-celadon">STREAMLIT</span>
      </div>
      <div className="relative z-10 grid grid-cols-4 gap-2 my-auto">
        {['0.96', '0.92', '0.89', '0.85'].map((sim, idx) => (
          <div
            key={sim}
            className="rounded-lg border border-sage-400/20 bg-pine-800/80 p-2 text-center font-mono"
          >
            <div className="text-[10px] text-sage-400">Top #{idx + 1}</div>
            <div className="text-xs font-semibold text-celadon mt-0.5">{sim}</div>
          </div>
        ))}
      </div>
      <div className="relative z-10 text-[10px] font-mono text-sage-400">
        Collaborative + Content-Based Filtering
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All')
  const [query, setQuery] = useState('')
  const [activeVideoProject, setActiveVideoProject] = useState<Project | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Press '/' to focus project search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
      if (e.key === 'Escape' && activeVideoProject) {
        setActiveVideoProject(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeVideoProject])

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeFilter === 'All'
          ? true
          : activeFilter === 'Demos'
            ? Boolean(project.videoId)
            : project.category === activeFilter

      const q = query.trim().toLowerCase()
      if (!q) return matchesCategory

      return (
        matchesCategory &&
        (project.title.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          project.tags.some((t) => t.toLowerCase().includes(q)))
      )
    })
  }, [activeFilter, query])

  return (
    <section id="projects" className="relative lg:pl-16 bg-pine-900 pt-6 sm:pt-10">
      {/* KINDER-Inspired Rounded Architectural Sheet Container */}
      <div className="rounded-t-[2.25rem] sm:rounded-t-[3rem] bg-sage-50 bg-tech-dots-light text-pine-950 px-5 sm:px-10 lg:px-14 xl:px-20 pt-16 sm:pt-24 pb-24 border-t border-sage-300/60">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-sage-200/80 border border-moss-700/15 px-3.5 py-1 text-xs font-mono font-semibold uppercase tracking-wider text-moss-700 mb-4">
                <Layers className="h-3.5 w-3.5" />
                <span>01 / Engineering Archive · {PROJECTS.length} Systems</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-pine-950">
                Selected &amp; Featured Projects
              </h2>
              <p className="mt-3 text-base sm:text-lg text-pine-800/75 leading-relaxed">
                Research-backed network security ML, retrieval-augmented learning laboratories,
                real-time computer vision, and full-stack web applications.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-sage-600" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by stack, topic, or title..."
                className="w-full rounded-xl bg-white border border-sage-300 pl-10 pr-12 py-2.5 text-sm text-pine-950 placeholder:text-sage-600/75 shadow-sm focus:outline-none focus:border-moss-600 focus:ring-2 focus:ring-moss-600/15 transition-all"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sage-600 hover:text-pine-950"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="pointer-events-none hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 rounded border border-sage-200 bg-sage-100 px-1.5 py-0.5 font-mono text-[10px] text-sage-600">
                  /
                </kbd>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-sage-200">
            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((f) => {
                const active = activeFilter === f.key
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActiveFilter(f.key)}
                    className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active ? 'text-sage-50' : 'text-pine-800 hover:bg-sage-200/70'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter-pill"
                        className="absolute inset-0 rounded-full bg-pine-900"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {f.key === 'Demos' && <Video className="h-3.5 w-3.5" />}
                      {f.label}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="font-mono text-xs text-sage-600">
              Showing <span className="font-semibold text-pine-950">{filteredProjects.length}</span>{' '}
              of {PROJECTS.length} projects
            </div>
          </div>

          {/* Project Cards Grid */}
          {filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-sage-300 bg-white/80 p-12 text-center">
              <p className="text-base font-medium text-pine-900">
                No projects matched &ldquo;{query}&rdquo; in this category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setActiveFilter('All')
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-pine-900 px-4 py-2 text-xs font-semibold text-sage-50 hover:bg-moss-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const isFlagship = project.featured && activeFilter === 'All' && !query && index === 0
                  return (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.24) }}
                      className={`group relative flex flex-col rounded-2xl bg-white border border-sage-200/90 shadow-sm hover:shadow-xl hover:shadow-pine-950/8 hover:border-sage-400 transition-all duration-300 overflow-hidden ${
                        isFlagship ? 'md:col-span-2 xl:col-span-2' : ''
                      }`}
                    >
                      {/* Top Media / Interactive Demo or Custom Technical Schematic */}
                      <div className={`relative w-full overflow-hidden ${isFlagship ? 'h-56 sm:h-64' : 'h-48'}`}>
                        {project.videoId ? (
                          <button
                            type="button"
                            onClick={() => setActiveVideoProject(project)}
                            className="relative h-full w-full block text-left cursor-pointer group/video"
                            aria-label={`Play video demo for ${project.title}`}
                          >
                            <img
                              src={`https://img.youtube.com/vi/${project.videoId}/maxresdefault.jpg`}
                              alt={`${project.title} demo preview`}
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.src = `https://img.youtube.com/vi/${project.videoId}/hqdefault.jpg`
                              }}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover/video:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-pine-950/25 to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="inline-flex items-center gap-2 rounded-full bg-pine-950/80 backdrop-blur-md border border-sage-300/40 px-4 py-2 text-xs font-mono font-semibold text-celadon shadow-lg transition-transform duration-200 group-hover/video:scale-105 group-hover/video:bg-moss-700">
                                <Play className="h-3.5 w-3.5 fill-celadon" />
                                Watch Demo
                              </span>
                            </div>
                          </button>
                        ) : project.schematicType ? (
                          <ProjectSchematic type={project.schematicType} />
                        ) : null}

                        {/* Floating Top-Left Badge */}
                        {project.badge && (
                          <div className="pointer-events-none absolute top-3 left-3 z-20">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-celadon/95 backdrop-blur-sm border border-pine-900/15 px-3 py-1 text-[11px] font-mono font-semibold text-pine-950 shadow-sm">
                              <Sparkles className="h-3 w-3 text-moss-700" />
                              {project.badge}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Card Content Body */}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-start justify-between gap-3 mb-2.5">
                          <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-moss-600">
                            {project.category}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {project.videoId && (
                              <button
                                type="button"
                                onClick={() => setActiveVideoProject(project)}
                                title="Watch video walkthrough"
                                className="p-2 rounded-lg border border-sage-200 text-pine-800 hover:bg-sage-100 hover:border-sage-400 transition-colors cursor-pointer"
                              >
                                <Play className="h-4 w-4" />
                              </button>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="External Post / Demo"
                                className="p-2 rounded-lg border border-sage-200 text-pine-800 hover:bg-sage-100 hover:border-sage-400 transition-colors"
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            )}
                            {project.sourceUrl && (
                              <a
                                href={project.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="View Source on GitHub"
                                className="p-2 rounded-lg border border-sage-200 text-pine-800 hover:bg-pine-900 hover:text-sage-50 hover:border-pine-900 transition-colors"
                              >
                                <GitHubIcon className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </div>

                        <h3 className="font-display text-xl font-bold text-pine-950 leading-snug group-hover:text-moss-700 transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm text-pine-800/80 leading-relaxed flex-1">
                          {project.description}
                        </p>

                        <div className="mt-5 pt-4 border-t border-sage-100 flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => setQuery(tag)}
                              title={`Filter by ${tag}`}
                              className="px-2.5 py-1 rounded-md bg-sage-100/90 hover:bg-sage-200 text-pine-900 font-mono text-[11px] font-medium transition-colors cursor-pointer"
                            >
                              {tag}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {/* Interactive Video Walkthrough Modal */}
      <AnimatePresence>
        {activeVideoProject && activeVideoProject.videoId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-pine-950/85 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-pine-900 border border-sage-400/30 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-sage-400/15">
                <div>
                  <div className="font-mono text-[11px] text-sage-300">PROJECT WALKTHROUGH</div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-sage-50">
                    {activeVideoProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideoProject(null)}
                  className="p-2 rounded-lg bg-pine-800 text-sage-200 hover:text-white hover:bg-pine-700 transition-colors cursor-pointer"
                  aria-label="Close video modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="aspect-video w-full bg-black">
                <iframe
                  title={`${activeVideoProject.title} video demo`}
                  src={`https://www.youtube.com/embed/${activeVideoProject.videoId}?autoplay=1`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <div className="px-5 py-3.5 bg-pine-950/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {activeVideoProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded bg-pine-800 text-sage-200 font-mono text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {activeVideoProject.sourceUrl && (
                  <a
                    href={activeVideoProject.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sage-300 px-3.5 py-1.5 text-xs font-semibold text-pine-950 hover:bg-celadon transition-colors"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    View Repository
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
