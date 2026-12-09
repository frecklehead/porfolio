import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  TerminalSquare,
} from 'lucide-react'
import { PROJECTS, SKILL_DOMAINS } from '../data/portfolioData'

const DOMAIN_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  'ai-ml': BrainCircuit,
  frontend: Layout,
  backend: Server,
  databases: Database,
  systems: Cpu,
}

function matchesProjectSkill(skill: string, projectTags: string[], description: string): boolean {
  const normalized = skill.toLowerCase()
  const text = `${projectTags.join(' ')} ${description}`.toLowerCase()
  if (normalized.includes('cnn/lstm')) {
    return text.includes('cnn') || text.includes('lstm')
  }
  if (normalized.includes('rag')) {
    return text.includes('rag') || text.includes('gemini') || text.includes('agent')
  }
  if (normalized.includes('ryu')) {
    return text.includes('ryu') || text.includes('sdn')
  }
  if (normalized.includes('shadcn')) {
    return text.includes('shadcn')
  }
  if (normalized.includes('prisma')) {
    return text.includes('prisma')
  }
  return text.includes(normalized)
}

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string>('Python')

  const matchingProjects = useMemo(() => {
    if (!selectedSkill) return []
    return PROJECTS.filter((p) => matchesProjectSkill(selectedSkill, p.tags, p.description))
  }, [selectedSkill])

  return (
    <section
      id="skills"
      className="relative lg:pl-16 bg-pine-900 bg-tech-grid-dark text-sage-50 py-20 sm:py-28 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-sage-400/15"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sage-400/30 bg-pine-800/80 px-3.5 py-1 text-xs font-mono font-semibold uppercase tracking-wider text-sage-200 mb-4">
              <TerminalSquare className="h-3.5 w-3.5 text-celadon" />
              <span>02 / Technical Stack &amp; Capabilities</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-sage-50">
              Skills &amp; Engineering Toolkit
            </h2>
            <p className="mt-3 text-base sm:text-lg text-sage-200/80 leading-relaxed">
              A comprehensive stack honed across SDN security research, applied deep learning, and
              production full-stack systems. Select any technology below to inspect where it is used.
            </p>
          </div>

          {/* Live Skill Telemetry Readout */}
          <div className="rounded-2xl border border-sage-400/25 bg-pine-800/85 p-4 sm:p-5 lg:w-96 shrink-0">
            <div className="flex items-center justify-between text-xs font-mono text-sage-300 mb-2">
              <span>ACTIVE_INSPECTOR</span>
              <span className="text-celadon">{selectedSkill}</span>
            </div>
            {matchingProjects.length > 0 ? (
              <div>
                <div className="text-xs text-sage-200/90 mb-2">
                  Used in <span className="font-semibold text-celadon">{matchingProjects.length}</span>{' '}
                  featured {matchingProjects.length === 1 ? 'project' : 'projects'}:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {matchingProjects.slice(0, 4).map((proj) => (
                    <a
                      key={proj.id}
                      href="#projects"
                      className="px-2.5 py-1 rounded-md bg-pine-900 border border-sage-400/25 text-[11px] font-mono text-sage-100 hover:border-celadon transition-colors truncate max-w-[170px]"
                    >
                      {proj.shortTitle ?? proj.title.split('–')[0].split(', ')[0].trim()}
                    </a>
                  ))}
                  {matchingProjects.length > 4 && (
                    <span className="px-2 py-1 rounded-md bg-moss-700/60 text-[11px] font-mono text-celadon">
                      +{matchingProjects.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xs text-sage-200/80">
                Core toolkit capability applied across coursework, internships, and systems labs.
              </p>
            )}
          </div>
        </div>

        {/* 6 Capability Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_DOMAINS.map((domain, idx) => {
            const Icon = DOMAIN_ICONS[domain.id] ?? Code2
            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group relative rounded-2xl border border-sage-400/20 bg-pine-800/55 p-6 hover:border-sage-300/50 hover:bg-pine-800/80 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-300/15 border border-sage-300/30 text-celadon group-hover:bg-sage-300 group-hover:text-pine-950 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-sage-400">{domain.code}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-sage-50">{domain.title}</h3>
                  <p className="mt-1.5 text-sm text-sage-200/75 leading-relaxed">{domain.summary}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-sage-400/15 flex flex-wrap gap-2">
                  {domain.skills.map((skill) => {
                    const isSelected = selectedSkill === skill
                    return (
                      <button
                        key={skill}
                        type="button"
                        onMouseEnter={() => setSelectedSkill(skill)}
                        onClick={() => setSelectedSkill(skill)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-celadon text-pine-950 font-semibold shadow-sm'
                            : 'bg-pine-900/90 text-sage-100 border border-sage-400/20 hover:border-sage-300/60'
                        }`}
                      >
                        {skill}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
