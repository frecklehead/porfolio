import { motion } from 'motion/react'
import { ArrowUpRight, HeartHandshake, MapPin } from 'lucide-react'
import { VOLUNTEERING } from '../data/portfolioData'

export default function VolunteeringSection() {
  return (
    <section
      id="volunteering"
      className="relative lg:pl-16 bg-pine-900 bg-tech-grid-dark text-sage-50 py-20 sm:py-28 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-sage-400/15"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-celadon mb-3">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>04 · Leadership &amp; Community</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-sage-50">
              Engineering{' '}
              <span className="font-serif-editorial italic font-normal text-celadon">
                outreach
              </span>{' '}
              &amp; open source.
            </h2>
          </div>
          <p className="max-w-md text-sm text-sage-300 leading-relaxed">
            Leading women-in-engineering initiatives at Pulchowk Campus, teaching security literacy
            to middle schoolers, and contributing across Python and web ecosystems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {VOLUNTEERING.map((role, index) => (
            <motion.article
              key={role.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-2xl border border-sage-400/20 bg-pine-800/80 p-6 sm:p-7 flex flex-col justify-between hover:border-celadon/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-sage-400 mb-4">
                  <span>{role.duration}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {role.location}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-sage-50 tracking-tight">
                  {role.title}
                </h3>
                <p className="text-xs font-mono text-celadon mt-1 mb-4">{role.organization}</p>
                <p className="text-sm text-sage-200/85 leading-relaxed">{role.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-sage-400/15 flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-md bg-pine-950/80 border border-sage-400/20 px-2.5 py-1 text-xs font-mono text-celadon">
                  {role.impact}
                </span>

                {role.link && (
                  <a
                    href={role.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-sage-200 hover:text-celadon transition-colors"
                  >
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
