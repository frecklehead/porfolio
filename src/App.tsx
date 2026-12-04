import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Mascot, { MASCOT_LOOKS, type MascotLook } from './components/Mascot'
import PixelMascot from './components/PixelMascot'
import {
  AmbDemo,
  IntDemo,
  LabDemo,
  MlDemo,
  OcrDemo,
  PoseDemo,
  SdnDemo,
} from './components/PhoneDemos'
import {
  ABOUT_CHAPTERS,
  ACHIEVEMENTS,
  BLOG_POSTS,
  CREDENTIALS,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
  VOLUNTEERING,
} from './data/portfolioData'

const FEATURED_ORDER = [
  'sdn-mitm-detector',
  'labsathi',
  'rakshya-kawach',
  'eduperks',
  'prepify',
  'ambulance-booking',
  'ml-from-scratch',
] as const

const SCENE_LINES: Record<string, string[]> = {
  hero: [
    "Hi, I'm Pra. Scroll down and I'll show you around.",
    'I build AI systems and full-stack products.',
  ],
  'sdn-mitm-detector': [
    'My 10Con research paper.',
    '25 per-flow features scored by CNN+LSTM.',
    'Tap an attack to watch Ryu block it.',
  ],
  labsathi: [
    'This one won Locus Hack-a-Week 2025.',
    'Pick a chemical. Watch the beaker.',
    'RAG agents coach students through each lab.',
  ],
  'rakshya-kawach': [
    'Real-time PoseNet + LSTM safety coach.',
    'Tap a stance to test motion recognition.',
  ],
  eduperks: [
    'Student discounts, without the fakes.',
    'Tap "Scan ID" to test OCR verification.',
  ],
  prepify: [
    'This one interviews you.',
    'Tap a question for instant feedback.',
  ],
  'ambulance-booking': [
    'Emergency dispatch on a live map.',
    'Drag the green pin. The ETA updates.',
  ],
  'ml-from-scratch': [
    'Machine learning, pure NumPy.',
    'Tap the plot to add points and refit.',
  ],
  more: ['Plenty more where those came from.'],
  skills: ['My toolbox. Hover a chip.', 'Systems & ML on one side, web on the other.'],
  blog: ['I write about what I learn on Medium.'],
  wins: ['Some wins I’m proud of.', 'And the IEEE WIE community work I love.'],
  about: ['The human behind the terminal.', 'Still loyal to #00FF00.'],
  contact: ['Got a project or role? Let’s talk.', 'Click my email to copy it.'],
}

function renderDemo(id: string) {
  switch (id) {
    case 'sdn-mitm-detector':
      return <SdnDemo />
    case 'labsathi':
      return <LabDemo />
    case 'rakshya-kawach':
      return <PoseDemo />
    case 'eduperks':
      return <OcrDemo />
    case 'prepify':
      return <IntDemo />
    case 'ambulance-booking':
      return <AmbDemo />
    case 'ml-from-scratch':
      return <MlDemo />
    default:
      return null
  }
}

export default function App() {
  const [scene, setScene] = useState('hero')
  const [lineIdx, setLineIdx] = useState(0)
  const [tempLine, setTempLine] = useState<string | null>(null)
  const [spin, setSpin] = useState(false)
  const [dressOpen, setDressOpen] = useState(false)
  const [look, setLook] = useState<MascotLook>(MASCOT_LOOKS[0])
  const [copied, setCopied] = useState(false)
  const [activeChapterId, setActiveChapterId] = useState(ABOUT_CHAPTERS[0].id)
  const timerRef = useRef<number | null>(null)

  const featuredProjects = FEATURED_ORDER.map((id) =>
    PROJECTS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p))

  const moreProjects = PROJECTS.filter(
    (p) => !FEATURED_ORDER.includes(p.id as (typeof FEATURED_ORDER)[number]),
  )

  const say = (text: string, ms = 2600) => {
    setTempLine(text)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setTempLine(null), ms)
  }

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'))
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        const nextScene = visible?.target.getAttribute('data-scene')
        if (nextScene) setScene(nextScene)
      },
      { threshold: 0.35 },
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setLineIdx(0)
    const id = window.setInterval(() => {
      setLineIdx((i) => i + 1)
    }, 3600)
    return () => window.clearInterval(id)
  }, [scene])

  const lines = SCENE_LINES[scene] ?? SCENE_LINES.hero
  const activeLine = tempLine ?? lines[lineIdx % lines.length]

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      say('Copied! Talk soon.', 2400)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const doTrick = () => {
    setSpin(true)
    say('Wheeeee!', 1400)
    window.setTimeout(() => setSpin(false), 900)
  }

  const activeChapter =
    ABOUT_CHAPTERS.find((c) => c.id === activeChapterId) ?? ABOUT_CHAPTERS[0]

  const socialLinks = [
    { label: 'GitHub', href: PROFILE.github },
    { label: 'LinkedIn', href: PROFILE.linkedin },
    { label: 'YouTube', href: PROFILE.youtube },
    { label: 'Medium', href: PROFILE.medium },
    { label: 'Kaggle', href: PROFILE.kaggle },
    { label: 'LeetCode', href: PROFILE.leetcode },
    { label: 'X / Twitter', href: PROFILE.twitter },
  ]

  return (
    <div className="min-h-screen bg-[#f5faf6] text-[#111e16]">
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#111e16] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#f5faf6]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#b8d5bf] bg-[#f5faf6]/90 px-6 py-4 backdrop-blur-md">
        <a
          href="#home"
          className="font-mono text-xs sm:text-[13px] font-medium text-[#3d5546] hover:text-[#111e16] transition-colors"
        >
          {PROFILE.name}
        </a>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-semibold">
          <a href="#projects" className="hover:text-[#2d6a4f] transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-[#2d6a4f] transition-colors">
            Skills
          </a>
          <a href="#blog" className="hover:text-[#2d6a4f] transition-colors">
            Blog
          </a>
          <a href="#achievements" className="hover:text-[#2d6a4f] transition-colors">
            Wins
          </a>
          <a href="#about" className="hover:text-[#2d6a4f] transition-colors">
            About
          </a>
          <a href="#contact" className="hover:text-[#2d6a4f] transition-colors">
            Contact
          </a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section
          id="home"
          data-scene="hero"
          className="min-h-[88vh] flex items-center py-14 sm:py-20"
        >
          <div className="max-w-[1100px] w-full mx-auto px-6">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <span className="font-mono text-xs text-[#3d5546] tracking-wide">
                  {PROFILE.status.toLowerCase()} · {PROFILE.location.toLowerCase()}
                </span>
                <h1 className="text-[clamp(48px,8vw,108px)] font-extrabold leading-[0.92] tracking-[-0.045em] mt-4 mb-6">
                  {PROFILE.firstName}{' '}
                  <span className="hero-shadow inline-block text-[#2d6a4f]">Aryal</span>
                </h1>
                <p className="max-w-[540px] text-lg sm:text-[20px] leading-[1.45] text-[#111e16] mb-8">
                  {PROFILE.heroSummary}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-full bg-[#111e16] text-[#f5faf6] px-7 py-3.5 font-bold text-sm sm:text-base transition-transform hover:scale-[1.03] min-h-[44px]"
                  >
                    View projects
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full border-2 border-[#111e16] bg-[#cdebd4] text-[#111e16] px-7 py-3.5 font-bold text-sm sm:text-base transition-transform hover:scale-[1.03] min-h-[44px]"
                  >
                    Contact me
                  </a>
                </div>
              </div>

              <div className="relative">
                <PixelMascot dressFilter={look.dressFilter} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-8 mt-12 border-t border-[#b8d5bf]">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.role}
                  className="rounded-2xl border border-[#b8d5bf] bg-[#ddf2e2]/65 px-4 py-3"
                >
                  <div className="font-mono text-[11px] text-[#2d6a4f] font-semibold">
                    {cred.org}
                  </div>
                  <div className="font-bold text-sm mt-0.5">{cred.role}</div>
                  <div className="text-xs text-[#3d5546] mt-0.5">{cred.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Project Scenes */}
        <div id="projects">
          {featuredProjects.map((project, index) => {
            const isPastel = index % 2 === 0
            return (
              <section
                key={project.id}
                data-scene={project.id}
                className={`py-20 sm:py-24 border-t border-[#b8d5bf] ${
                  isPastel ? 'bg-[#cdebd4]' : 'bg-[#f5faf6]'
                }`}
              >
                <div className="max-w-[1100px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10 md:gap-14 items-center">
                  <div>
                    <span className="font-mono text-xs text-[#2d6a4f] font-semibold">
                      // {project.category}
                      {project.badge ? ` · ${project.badge}` : ''}
                    </span>
                    <h2 className="text-[clamp(34px,4.8vw,58px)] font-extrabold tracking-[-0.035em] leading-[1.02] mt-2.5 mb-4">
                      {project.shortTitle ?? project.title}
                    </h2>
                    <p className="max-w-[460px] text-[17px] sm:text-[18px] leading-[1.5] text-[#111e16] mb-5">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-7">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border-[1.5px] border-[#111e16] px-3 py-1 text-[13px] font-medium ${
                            isPastel ? 'bg-[#f5faf6]/75' : 'bg-[#ddf2e2]'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#111e16] text-[#f5faf6] px-6 py-3 font-bold text-sm transition-transform hover:scale-[1.03] min-h-[44px]"
                        >
                          View code
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.videoId && (
                        <a
                          href={`https://youtu.be/${project.videoId}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111e16] bg-white text-[#111e16] px-6 py-3 font-bold text-sm transition-transform hover:scale-[1.03] min-h-[44px]"
                        >
                          Watch demo
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div>{renderDemo(project.id)}</div>
                </div>
              </section>
            )
          })}
        </div>

        {/* More Work */}
        <section data-scene="more" className="py-24 border-t border-[#b8d5bf] bg-[#f5faf6]">
          <div className="max-w-[1100px] mx-auto px-6">
            <span className="font-mono text-xs text-[#2d6a4f] font-semibold">// more work</span>
            <h2 className="text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-0.035em] mt-2 mb-8">
              And more
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {moreProjects.map((project, i) => {
                const href = project.sourceUrl ?? project.liveUrl ?? PROFILE.github
                return (
                  <a
                    key={project.id}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="card-lift group rounded-[20px] border-2 border-[#111e16] bg-white hover:bg-[#cdebd4] p-5 flex flex-col gap-2 no-underline"
                  >
                    {project.videoId && (
                      <img
                        src={`https://i.ytimg.com/vi/${project.videoId}/hqdefault.jpg`}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="w-[calc(100%+40px)] -mx-5 -mt-5 mb-2 rounded-t-[18px] aspect-video object-cover border-b-2 border-[#111e16]"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#3d5546]">
                        {String(i + 1).padStart(2, '0')} · {project.category}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#111e16]" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold tracking-[-0.02em] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#3d5546] group-hover:text-[#111e16] leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#111e16]/40 bg-[#f5faf6] px-2.5 py-0.5 text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          data-scene="skills"
          className="py-24 border-t border-[#b8d5bf] bg-[#ddf2e2]/55"
        >
          <div className="max-w-[1100px] mx-auto px-6">
            <span className="font-mono text-xs text-[#2d6a4f] font-semibold">// tech stack</span>
            <h2 className="text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-0.035em] mt-2 mb-10">
              Skills &amp; expertise
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {SKILL_DOMAINS.map((domain) => (
                <div
                  key={domain.id}
                  className="rounded-[20px] border-2 border-[#111e16] bg-white p-5 flex flex-col gap-3"
                >
                  <span className="font-mono text-xs text-[#2d6a4f] font-semibold">
                    {domain.title}
                  </span>
                  <p className="text-sm text-[#3d5546] leading-relaxed">{domain.summary}</p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-1">
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border-[1.5px] border-[#111e16] px-3 py-1 text-[13px] font-medium bg-[#f5faf6] hover:bg-[#cdebd4] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog */}
        <section id="blog" data-scene="blog" className="py-24 border-t border-[#b8d5bf] bg-[#f5faf6]">
          <div className="max-w-[1100px] mx-auto px-6">
            <span className="font-mono text-xs text-[#2d6a4f] font-semibold">// writing</span>
            <h2 className="text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-0.035em] mt-2 mb-8">
              Blog posts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {BLOG_POSTS.map((post) => (
                <a
                  key={post.id}
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="card-lift rounded-[20px] border-2 border-[#111e16] bg-white hover:bg-[#cdebd4] p-5 flex flex-col gap-2.5 no-underline"
                >
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                      className="w-[calc(100%+40px)] -mx-5 -mt-5 mb-1 rounded-t-[18px] aspect-video object-cover border-b-2 border-[#111e16]"
                    />
                  )}
                  <span className="font-mono text-xs text-[#3d5546]">
                    {post.pubDate} · {post.readTime}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#3d5546] leading-relaxed">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#111e16]/40 bg-[#f5faf6] px-2.5 py-0.5 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements & Volunteering */}
        <section
          id="achievements"
          data-scene="wins"
          className="py-24 border-t border-[#b8d5bf] bg-[#cdebd4]/60"
        >
          <div className="max-w-[1100px] mx-auto px-6">
            <span className="font-mono text-xs text-[#2d6a4f] font-semibold">// recognition</span>
            <h2 className="text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-0.035em] mt-2 mb-8">
              Achievements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[20px] border-2 border-[#111e16] bg-white p-5 flex flex-col gap-2"
                >
                  <span className="font-mono text-xs text-[#2d6a4f] font-semibold">
                    {item.date} · {item.highlight}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#3d5546] leading-relaxed mt-auto">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <h2
              id="volunteering"
              className="text-[clamp(32px,4.5vw,52px)] font-extrabold tracking-[-0.035em] mt-16 mb-8"
            >
              Volunteering &amp; leadership
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {VOLUNTEERING.map((role) => (
                <div
                  key={role.id}
                  className="rounded-[20px] border-2 border-[#111e16] bg-white p-5 flex flex-col gap-2"
                >
                  <span className="font-mono text-xs text-[#2d6a4f] font-semibold">
                    {role.duration}
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] leading-snug">
                    {role.title} · {role.organization}
                  </h3>
                  <p className="text-sm text-[#3d5546] leading-relaxed">{role.description}</p>
                  <div className="flex items-center justify-between gap-2 mt-auto pt-2">
                    <span className="font-mono text-xs text-[#111e16] font-semibold">
                      {role.impact}
                    </span>
                    {role.link && (
                      <a
                        href={role.link}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-[#2d6a4f] underline underline-offset-4 hover:text-[#111e16]"
                      >
                        Visit
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" data-scene="about" className="py-24 border-t border-[#b8d5bf] bg-[#f5faf6]">
          <div className="max-w-[1100px] mx-auto px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-mono text-xs text-[#2d6a4f] font-semibold">
                  // {activeChapter.subtitle.toLowerCase()}
                </span>
                <h2 className="text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-0.035em] mt-2">
                  {activeChapter.title}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="About chapters">
                {ABOUT_CHAPTERS.map((chap) => (
                  <button
                    key={chap.id}
                    type="button"
                    role="tab"
                    aria-selected={chap.id === activeChapter.id}
                    onClick={() => setActiveChapterId(chap.id)}
                    className={`rounded-full border-[1.5px] border-[#111e16] px-4 py-2 text-xs sm:text-sm font-bold transition-colors min-h-[40px] ${
                      chap.id === activeChapter.id
                        ? 'bg-[#cdebd4] text-[#111e16]'
                        : 'bg-white text-[#3d5546] hover:bg-[#ddf2e2]'
                    }`}
                  >
                    {chap.index} · {chap.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 items-center">
              <figure>
                <img
                  src={activeChapter.image}
                  alt={activeChapter.imageCaption}
                  className="w-full max-h-[420px] object-cover rounded-[24px] border-2 border-[#111e16] bg-[#ddf2e2]"
                />
                <figcaption className="font-mono text-xs text-[#3d5546] mt-3">
                  {activeChapter.imageCaption}
                </figcaption>
              </figure>

              <div>
                <p className="inline-block font-mono text-xs sm:text-sm text-[#111e16] bg-[#cdebd4] border border-[#111e16] rounded-lg px-3 py-1.5 mb-5">
                  {activeChapter.command}
                </p>
                <div className="space-y-4 text-[17px] sm:text-[18px] leading-[1.55] text-[#111e16] max-w-[540px]">
                  {activeChapter.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {activeChapter.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-xl border border-[#b8d5bf] bg-[#ddf2e2]/65 px-4 py-3"
                    >
                      <div className="font-mono text-[11px] text-[#2d6a4f] font-semibold">
                        {h.label}
                      </div>
                      <div className="font-bold text-sm mt-0.5">{h.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contact Footer */}
      <footer id="contact" data-scene="contact" className="bg-[#111e16] text-[#f5faf6] py-24 sm:py-32">
        <div className="max-w-[1100px] mx-auto px-6">
          <h2 className="text-[clamp(40px,7vw,90px)] font-extrabold tracking-[-0.04em] leading-[0.96] mb-7">
            Let’s create something amazing.
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2.5 bg-transparent border-0 border-b-[3px] border-[#9fd8ae] text-[#f5faf6] text-[clamp(20px,3vw,34px)] font-bold pb-1 text-left hover:text-[#cdebd4] transition-colors"
            >
              <span>{PROFILE.email}</span>
              {copied ? (
                <Check className="w-6 h-6 text-[#9fd8ae]" aria-hidden="true" />
              ) : (
                <Copy className="w-5 h-5 text-[#9fd8ae]" aria-hidden="true" />
              )}
            </button>
            <span className="font-mono text-xs text-[#9fd8ae]" aria-live="polite">
              {copied ? 'Copied to clipboard' : ''}
            </span>
          </div>

          <p className="font-mono text-xs sm:text-sm text-[#b8d5bf] mt-4">
            {PROFILE.location} · replies in 24–48 hours ·{' '}
            <a href={PROFILE.phoneHref} className="underline underline-offset-4 hover:text-[#cdebd4]">
              {PROFILE.phone}
            </a>
          </p>

          <div className="flex flex-wrap gap-5 mt-8 text-sm sm:text-base font-semibold">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-[#f5faf6] hover:text-[#9fd8ae] transition-colors underline underline-offset-4"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-14 pt-8 border-t border-[#2d6a4f]/50">
            <button
              type="button"
              onClick={doTrick}
              className="rounded-full bg-[#cdebd4] text-[#111e16] font-bold px-5 py-2.5 text-sm hover:bg-[#9fd8ae] transition-colors min-h-[44px]"
            >
              Do a trick
            </button>
            <button
              type="button"
              onClick={() => setDressOpen((d) => !d)}
              aria-expanded={dressOpen}
              className="rounded-full bg-[#f5faf6] text-[#111e16] font-bold px-5 py-2.5 text-sm hover:bg-[#cdebd4] transition-colors min-h-[44px]"
            >
              Dress me up
            </button>
            {dressOpen &&
              MASCOT_LOOKS.map((l) => (
                <button
                  key={l.name}
                  type="button"
                  onClick={() => {
                    setLook(l)
                    say(`Fresh ${l.name.toLowerCase()} look!`, 2000)
                  }}
                  className={`rounded-full border-2 px-4 py-2 text-xs font-bold transition-colors min-h-[40px] ${
                    look.name === l.name
                      ? 'border-[#9fd8ae] bg-[#9fd8ae] text-[#111e16]'
                      : 'border-[#f5faf6] text-[#f5faf6] hover:bg-[#f5faf6]/10'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            <span className="font-mono text-xs text-[#b8d5bf] sm:ml-auto">
              © 2026 {PROFILE.name}
            </span>
          </div>
        </div>
      </footer>

      <Mascot line={activeLine} spin={spin} look={look} scene={scene} onSay={say} />
    </div>
  )
}
