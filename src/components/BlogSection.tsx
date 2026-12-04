import { motion } from 'motion/react'
import { ArrowUpRight, BookText, Clock } from 'lucide-react'
import { BLOG_POSTS, PROFILE, type BlogPost } from '../data/portfolioData'

function BlogDiagram({ type }: { type: BlogPost['diagramType'] }) {
  if (type === 'transformer') {
    return (
      <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
        <rect x="8" y="28" width="56" height="40" rx="6" fill="#182920" stroke="#93af97" />
        <text x="36" y="51" textAnchor="middle" fill="#e5efe5" fontSize="8" fontFamily="IBM Plex Mono">
          Q · K · V
        </text>
        <line x1="64" y1="48" x2="96" y2="48" stroke="#93af97" strokeDasharray="3 3" />
        <rect x="96" y="16" width="88" height="64" rx="8" fill="#22392d" stroke="#d4ead7" />
        <text x="140" y="42" textAnchor="middle" fill="#d4ead7" fontSize="8" fontFamily="IBM Plex Mono">
          MULTI-HEAD
        </text>
        <text x="140" y="55" textAnchor="middle" fill="#b2c8b4" fontSize="7" fontFamily="IBM Plex Mono">
          softmax(QKᵀ/√d)V
        </text>
        <line x1="184" y1="48" x2="214" y2="48" stroke="#d4ead7" />
        <rect x="214" y="28" width="58" height="40" rx="6" fill="#2d4f3e" stroke="#d4ead7" />
        <text x="243" y="51" textAnchor="middle" fill="#f3f7f2" fontSize="8" fontFamily="IBM Plex Mono">
          CONTEXT
        </text>
      </svg>
    )
  }

  if (type === 'tuning') {
    return (
      <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
        <line x1="22" y1="78" x2="260" y2="78" stroke="#587863" />
        <line x1="22" y1="14" x2="22" y2="78" stroke="#587863" />
        <path
          d="M 28 24 Q 72 68 140 60 T 254 22"
          fill="none"
          stroke="#93af97"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <path d="M 28 28 Q 86 72 152 66 T 254 58" fill="none" stroke="#d4ead7" strokeWidth="2.2" />
        <circle cx="152" cy="65" r="4.5" fill="#d4ead7" />
        <text x="152" y="53" textAnchor="middle" fill="#d4ead7" fontSize="7" fontFamily="IBM Plex Mono">
          optimal α
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 280 96" className="w-full h-24" aria-hidden="true">
      {['KAGGLE API', 'IMPUTE', 'STANDARDIZE'].map((step, i) => {
        const x = 10 + i * 92
        return (
          <g key={step}>
            <rect x={x} y="30" width="76" height="36" rx="6" fill="#182920" stroke="#93af97" />
            <text
              x={x + 38}
              y="51"
              textAnchor="middle"
              fill="#e5efe5"
              fontSize="7.5"
              fontFamily="IBM Plex Mono"
            >
              {step}
            </text>
            {i < 2 && <line x1={x + 76} y1="48" x2={x + 92} y2="48" stroke="#d4ead7" />}
          </g>
        )
      })}
    </svg>
  )
}

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="relative lg:pl-16 bg-sage-200/70 bg-tech-grid-sage text-pine-950 py-20 sm:py-28 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-pine-900/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-moss-700 mb-3">
              <BookText className="h-3.5 w-3.5" />
              <span>06 · Technical Writing</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-pine-950">
              Notes on{' '}
              <span className="font-serif-editorial italic font-normal text-moss-700">
                architectures
              </span>{' '}
              &amp; optimization.
            </h2>
          </div>

          <a
            href={PROFILE.medium}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-pine-900/20 bg-sage-50 px-4 py-2.5 text-xs font-mono font-medium text-pine-950 hover:bg-pine-900 hover:text-sage-50 transition-colors"
          >
            Read on Medium
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group rounded-2xl border border-pine-900/15 bg-sage-50 overflow-hidden flex flex-col justify-between hover:border-moss-700 transition-colors"
            >
              <div>
                {/* Diagram Header */}
                <div className="bg-pine-900 bg-tech-grid-dark p-4 border-b border-pine-900/15">
                  <BlogDiagram type={post.diagramType} />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between text-[11px] font-mono text-pine-900/60 mb-3">
                    <span>{post.pubDate}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-pine-950 leading-snug mb-3 group-hover:text-moss-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-pine-900/75 leading-relaxed">{post.excerpt}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-pine-900/10 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-sage-200/80 px-2 py-0.5 text-[11px] font-mono text-pine-900"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-moss-700 hover:text-pine-950 shrink-0"
                >
                  Read
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
