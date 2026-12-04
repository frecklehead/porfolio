import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { GitHubIcon, LinkedInIcon, YouTubeIcon } from './BrandIcons'
import { PROFILE } from '../data/portfolioData'

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [errors, setErrors] = useState<FormErrors>({})
  const [statusMsg, setStatusMsg] = useState('')

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    const trimmed = value.trim()
    if (field === 'name' && trimmed.length < 2) {
      return 'Please enter your name (at least 2 characters).'
    }
    if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.'
    }
    if (field === 'message' && trimmed.length < 10) {
      return 'Please share a brief note (at least 10 characters).'
    }
    return undefined
  }

  const handleBlur = (field: keyof FormErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
  }

  const handleChange = (field: keyof FormErrors, value: string) => {
    if (field === 'name') setName(value)
    if (field === 'email') setEmail(value)
    if (field === 'message') setMessage(value)

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }))
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors: FormErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    }
    setTouched({ name: true, email: true, message: true })
    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.email) {
      emailRef.current?.focus()
      return
    }
    if (nextErrors.message) {
      messageRef.current?.focus()
      return
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    setStatusMsg('Drafted your message in your mail client. You can also copy my email directly.')
  }

  return (
    <footer
      id="contact"
      className="relative lg:pl-16 bg-pine-950 bg-tech-grid-dark text-sage-50 pt-20 sm:pt-28 pb-12 px-5 sm:px-10 lg:px-14 xl:px-20 border-t border-sage-400/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-sage-400/15">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-celadon mb-4">
                <Mail className="h-3.5 w-3.5" />
                <span>07 · Contact</span>
              </div>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-sage-50 mb-5">
                Let&apos;s build something{' '}
                <span className="font-serif-editorial italic font-normal text-celadon">
                  inspectable
                </span>{' '}
                together.
              </h2>
              <p className="text-sm sm:text-base text-sage-300 leading-relaxed max-w-lg mb-8">
                Open to AI/ML engineering, security research collaborations, and full-stack product
                roles. Click below to copy my email or send a direct note.
              </p>

              {/* One-Click Copy Email */}
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group inline-flex items-center gap-3 rounded-xl border border-celadon/40 bg-pine-800 px-5 py-3.5 text-sm sm:text-base font-mono text-celadon hover:bg-celadon hover:text-pine-950 transition-colors"
                >
                  <span>{PROFILE.email}</span>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 opacity-75" />}
                </button>
                <span role="status" aria-live="polite" className="text-xs font-mono text-sage-300">
                  {copied ? 'Copied to clipboard' : 'Click to copy'}
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              {[
                { label: 'GitHub', href: PROFILE.github, icon: GitHubIcon },
                { label: 'LinkedIn', href: PROFILE.linkedin, icon: LinkedInIcon },
                { label: 'YouTube', href: PROFILE.youtube, icon: YouTubeIcon },
                { label: 'Medium', href: PROFILE.medium, icon: ArrowUpRight },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-sage-400/20 bg-pine-900 px-4 py-2.5 text-xs font-mono text-sage-200 hover:border-celadon hover:text-celadon transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {s.label}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right Column: Accessible Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-title"
              className="rounded-2xl border border-sage-400/20 bg-pine-900/90 p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-sage-400/15 pb-4">
                <h3 id="contact-form-title" className="font-display font-semibold text-lg text-sage-50">
                  Send a message
                </h3>
                <span className="text-[11px] font-mono text-sage-400">{PROFILE.coordinates}</span>
              </div>

              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-sage-200 mb-1.5">
                  Full name <span aria-hidden="true" className="text-celadon">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={(e) => handleBlur('name', e.target.value)}
                  aria-invalid={touched.name && Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-err' : undefined}
                  className="w-full rounded-xl border border-sage-400/25 bg-pine-950 px-4 py-3 text-base text-sage-50 placeholder:text-sage-400/50 focus:border-celadon"
                  placeholder="Your name"
                />
                {touched.name && errors.name && (
                  <p id="contact-name-err" className="mt-1.5 text-xs font-mono text-amber-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono text-sage-200 mb-1.5">
                  Email address <span aria-hidden="true" className="text-celadon">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={(e) => handleBlur('email', e.target.value)}
                  aria-invalid={touched.email && Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-err' : undefined}
                  className="w-full rounded-xl border border-sage-400/25 bg-pine-950 px-4 py-3 text-base text-sage-50 placeholder:text-sage-400/50 focus:border-celadon"
                  placeholder="you@domain.com"
                />
                {touched.email && errors.email && (
                  <p id="contact-email-err" className="mt-1.5 text-xs font-mono text-amber-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-sage-200 mb-1.5">
                  Project or inquiry <span aria-hidden="true" className="text-celadon">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  onBlur={(e) => handleBlur('message', e.target.value)}
                  aria-invalid={touched.message && Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-err' : undefined}
                  className="w-full rounded-xl border border-sage-400/25 bg-pine-950 px-4 py-3 text-base text-sage-50 placeholder:text-sage-400/50 focus:border-celadon"
                  placeholder="Tell me about the role, research topic, or build..."
                />
                {touched.message && errors.message && (
                  <p id="contact-message-err" className="mt-1.5 text-xs font-mono text-amber-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-celadon px-5 py-3.5 text-sm font-display font-bold text-pine-950 hover:bg-sage-100 transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Open in Mail Client
              </button>

              {statusMsg && (
                <p role="status" aria-live="polite" className="text-xs font-mono text-celadon pt-1">
                  {statusMsg}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal / Telemetry Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-sage-400">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.campus}
          </span>
          <span>{PROFILE.location} · Built with React, TypeScript &amp; Tailwind</span>
        </div>
      </div>
    </footer>
  )
}
