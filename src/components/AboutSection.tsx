import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Terminal, User } from 'lucide-react'
import { ABOUT_CHAPTERS } from '../data/portfolioData'

export default function AboutSection() {
  const [activeId, setActiveId] = useState(ABOUT_CHAPTERS[0].id)
  const chapter = ABOUT_CHAPTERS.find((c) => c.id === activeId) ?? ABOUT_CHAPTERS[0]

  return (
    <section
      id="about"
      className="relative lg:pl-16 bg-sage-50 bg-tech-dots-light text-pine-950 py-20 sm:py-28 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-pine-900/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-moss-700 mb-3">
              <User className="h-3.5 w-3.5" />
              <span>05 · Dossier</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-pine-950">
              Field notes{' '}
              <span className="font-serif-editorial italic font-normal text-moss-700">
                beyond
              </span>{' '}
              the repository.
            </h2>
          </div>

          {/* Chapter Selector Tabs */}
          <div
            className="grid grid-cols-2 sm:flex flex-wrap gap-2"
            role="tablist"
            aria-label="About chapters"
          >
            {ABOUT_CHAPTERS.map((item) => {
              const isActive = item.id === chapter.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-left transition-all border ${
                    isActive
                      ? 'bg-pine-900 text-sage-50 border-pine-900 shadow-xs'
                      : 'bg-white/80 text-pine-900 border-pine-900/15 hover:border-moss-700'
                  }`}
                >
                  <span
                    className={`block text-[10px] font-mono ${
                      isActive ? 'text-celadon' : 'text-moss-700'
                    }`}
                  >
                    {item.index} · {item.subtitle}
                  </span>
                  <span className="block font-display font-semibold text-sm">{item.title}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Chapter Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-pine-900/15 bg-white p-6 sm:p-10 shadow-xs"
          >
            {/* Image Column */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-pine-900/15 bg-pine-900">
                <img
                  src={chapter.image}
                  alt={chapter.imageCaption}
                  loading="lazy"
                  className={`w-full aspect-[4/3] object-cover ${
                    chapter.isCircularPortrait ? 'object-top' : 'object-center'
                  }`}
                />
                <div className="px-4 py-2.5 bg-pine-950 text-sage-200 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="truncate">{chapter.imageCaption}</span>
                  <span className="text-celadon shrink-0">CH.{chapter.index}</span>
                </div>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-sage-100 border border-pine-900/12 px-3 py-1.5 text-xs font-mono text-moss-700 mb-5">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{chapter.command}</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-pine-950 mb-4">
                  {chapter.title}
                </h3>

                <div className="space-y-3.5 text-sm sm:text-[15.5px] leading-relaxed text-pine-900/80">
                  {chapter.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-pine-900/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {chapter.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl bg-sage-50 border border-pine-900/10 px-4 py-3"
                  >
                    <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-moss-700">
                      {h.label}
                    </span>
                    <span className="block font-display font-semibold text-sm text-pine-950 mt-0.5">
                      {h.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
