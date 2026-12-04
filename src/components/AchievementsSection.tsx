import { useState } from 'react'
import { motion } from 'motion/react'
import { Award, BookOpen, Mic, Trophy } from 'lucide-react'
import { ACHIEVEMENTS, CREDENTIALS, type Achievement } from '../data/portfolioData'

type AchievementFilter = 'All' | Achievement['category']

const FILTERS: AchievementFilter[] = ['All', 'Competitions', 'Research', 'Speaking']

const CATEGORY_ICON: Record<Achievement['category'], typeof Trophy> = {
  Competitions: Trophy,
  Research: BookOpen,
  Speaking: Mic,
}

export default function AchievementsSection() {
  const [filter, setFilter] = useState<AchievementFilter>('All')

  const items =
    filter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === filter)

  return (
    <section
      id="achievements"
      className="relative lg:pl-16 bg-sage-100 bg-tech-grid-sage text-pine-950 py-20 sm:py-28 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-pine-900/12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-moss-700 mb-3">
              <Award className="h-3.5 w-3.5" />
              <span>03 · Recognition &amp; Credentials</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-pine-950">
              Milestones &amp;{' '}
              <span className="font-serif-editorial italic font-normal text-moss-700">
                peer-reviewed
              </span>{' '}
              wins.
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-xl bg-sage-200/75 p-1.5 border border-pine-900/12"
            role="tablist"
            aria-label="Filter achievements by category"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                    active
                      ? 'bg-pine-900 text-sage-50 shadow-xs'
                      : 'text-pine-900/75 hover:text-pine-950 hover:bg-sage-50/70'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {items.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category]
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group relative rounded-2xl border border-pine-900/15 bg-sage-50 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-moss-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-moss-700">
                      <Icon className="h-3.5 w-3.5" />
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-pine-900/55">{item.date}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-pine-950 tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-pine-900/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-pine-900/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-pine-900/50">
                    Verification
                  </span>
                  <span className="inline-flex items-center rounded-md bg-pine-900 text-celadon px-2.5 py-1 text-xs font-mono font-medium">
                    {item.highlight}
                  </span>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Academic & Industry Credentials Strip */}
        <div className="rounded-2xl border border-pine-900/15 bg-pine-900 text-sage-50 p-6 sm:p-8">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-sage-300">
              Education, Fellowships &amp; Industry
            </span>
            <span className="text-xs font-mono text-sage-400">2022 — 2026</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.role}
                className="rounded-xl border border-sage-400/15 bg-pine-800/70 p-4 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display font-semibold text-base text-sage-50 leading-snug">
                    {cred.role}
                  </p>
                  <p className="text-xs font-mono text-celadon mt-1">{cred.org}</p>
                </div>
                <p className="text-xs text-sage-300/85 mt-3 pt-3 border-t border-sage-400/10">
                  {cred.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
