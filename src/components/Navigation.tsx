import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Mail, Menu, Terminal, X } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { PROFILE } from '../data/portfolioData'

interface NavigationProps {
  activeSection: string
}

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects', railLabel: 'WORK' },
  { id: 'skills', label: 'Skills', railLabel: 'STACK' },
  { id: 'achievements', label: 'Recognition', railLabel: 'AWARDS' },
  { id: 'volunteering', label: 'Volunteering', railLabel: 'IMPACT' },
  { id: 'about', label: 'About', railLabel: 'ABOUT' },
  { id: 'blog', label: 'Blog', railLabel: 'WRITING' },
  { id: 'contact', label: 'Contact', railLabel: 'CONTACT' },
]

export default function Navigation({ activeSection }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Desktop Architectural Left Vertical Rail */}
      <aside
        aria-label="Primary vertical navigation"
        className="fixed top-0 left-0 z-50 hidden lg:flex h-screen w-16 flex-col items-center justify-between bg-sage-300 text-pine-950 border-r border-pine-900/15 py-6 select-none"
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          className="group relative flex h-10 w-10 items-center justify-center rounded-xl bg-pine-900 text-sage-100 font-display font-bold text-sm tracking-tight shadow-sm transition-transform duration-200 hover:scale-105"
          title="Prashamsa Aryal · Home"
        >
          <span>PA</span>
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-moss-600 ring-2 ring-sage-300" />
        </a>

        {/* Vertical Rotated Links */}
        <nav className="flex flex-col items-center gap-7 my-auto">
          {NAV_ITEMS.slice(0, 5).map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative flex items-center justify-center py-2 text-[11px] font-mono font-semibold tracking-[0.2em] transition-colors ${
                  isActive ? 'text-pine-950' : 'text-pine-900/60 hover:text-pine-950'
                }`}
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="rail-active-dot"
                    className="absolute -left-2.5 h-4 w-1 rounded-full bg-pine-900"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.railLabel}
              </a>
            )
          })}
        </nav>

        {/* Bottom Social Icons */}
        <div className="flex flex-col items-center gap-3.5 text-pine-900/80">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg hover:bg-pine-900/10 hover:text-pine-950 transition-colors"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg hover:bg-pine-900/10 hover:text-pine-950 transition-colors"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="p-2 rounded-lg hover:bg-pine-900/10 hover:text-pine-950 transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </aside>

      {/* Floating Pill Header Bar */}
      <header
        className={`fixed top-0 right-0 left-0 lg:left-16 z-40 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Left Brand Label (Visible on mobile, subtle status chip on desktop) */}
          <a
            href="#home"
            className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-mono backdrop-blur-md border transition-all ${
              scrolled
                ? 'bg-pine-900/90 border-sage-400/25 text-sage-100 shadow-lg shadow-pine-950/15'
                : 'bg-pine-900/75 border-sage-300/20 text-sage-100'
            }`}
          >
            <Terminal className="h-3.5 w-3.5 text-sage-300" />
            <span className="font-semibold tracking-tight">{PROFILE.firstName.toLowerCase()}.dev</span>
            <span className="hidden sm:inline text-sage-400">·</span>
            <span className="hidden sm:inline text-sage-200/90">ECE @ Pulchowk</span>
          </a>

          {/* KINDER-Inspired Capsule Navigation Pills */}
          <nav
            aria-label="Section navigation"
            className="hidden md:flex items-center gap-1.5 rounded-full p-1.5 bg-pine-900/85 backdrop-blur-md border border-sage-300/20 shadow-lg shadow-pine-950/15"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-pine-950'
                      : 'text-sage-100/85 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pill-nav-active"
                      className="absolute inset-0 rounded-full bg-sage-200"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Right Action Capsule + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-celadon px-4 py-2 text-xs font-semibold text-pine-950 shadow-md shadow-pine-950/10 border border-pine-900/10 hover:bg-sage-100 transition-all hover:-translate-y-0.5"
            >
              <span className="h-2 w-2 rounded-full bg-moss-600 animate-pulse" />
              <span>Open to Work</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-full bg-pine-900/90 text-sage-100 border border-sage-300/25 backdrop-blur-md"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mx-4 mt-3 rounded-2xl bg-pine-900/95 backdrop-blur-xl border border-sage-300/25 p-4 shadow-2xl"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-sage-300 text-pine-950 font-semibold'
                        : 'text-sage-100 hover:bg-pine-800'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-sage-300/15 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-pine-800 text-sage-200"
                    aria-label="GitHub"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-pine-800 text-sage-200"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="p-2 rounded-lg bg-pine-800 text-sage-200"
                    aria-label="Email"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-celadon px-4 py-2 text-xs font-semibold text-pine-950"
                >
                  <span className="h-2 w-2 rounded-full bg-moss-600" />
                  Reach Out
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
