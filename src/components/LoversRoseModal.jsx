import { useEffect, useState } from 'react'
import { CheckCircle2, Mail, Sparkles, X } from 'lucide-react'
import { OFFICIAL_MEDIA } from '../data/siteData'

export default function LoversRoseModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-xl p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Lovers Rose Early Access"
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#C66B7D]/35 bg-[#121015] shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient rose glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#C66B7D]/25 blur-3xl" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#F7F3EC] hover:border-[#F2D5A7] hover:text-[#F2D5A7] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative px-7 pt-10 pb-8 sm:px-9">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#C66B7D]/40 bg-[#C66B7D]/12 px-3.5 py-1 text-[10px] uppercase tracking-[0.26em] text-[#F2D5A7]">
              <Sparkles className="h-3 w-3" />
              Be The First To Listen
            </span>
            <img
              src={OFFICIAL_MEDIA.loversRoseLogo}
              alt="Lovers Rose"
              className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_6px_28px_rgba(198,107,125,0.35)]"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#B6ADA4] max-w-sm">
              Join Alicia&apos;s inner circle for first-listen access, private studio dispatches,
              limited vinyl drops, and early tour announcements.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-[#D9B37C]/35 bg-[#D9B37C]/10 p-6 text-center">
              <CheckCircle2 className="mx-auto mb-3 h-9 w-9 text-[#F2D5A7]" />
              <h4 className="font-serif text-2xl text-[#F7F3EC]">You&apos;re on the List</h4>
              <p className="mt-2 text-sm text-[#B6ADA4]">
                We&apos;ve reserved early-listen updates for{' '}
                <span className="text-[#F7F3EC] font-medium">{email}</span>. Watch your inbox for
                the next chapter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setEmail('')
                  setCity('')
                  onClose()
                }}
                className="mt-5 rounded-full border border-white/20 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#F2D5A7] hover:text-[#F2D5A7] transition-colors cursor-pointer"
              >
                Return to Site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-[#B6ADA4]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B6ADA4]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-white/14 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-[#F7F3EC] placeholder:text-[#B6ADA4]/50 focus:border-[#D9B37C] focus:outline-none focus:ring-1 focus:ring-[#D9B37C]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-[#B6ADA4]">
                  City / Country <span className="normal-case opacity-60">(Optional — for tour alerts)</span>
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York, NY"
                  className="w-full rounded-xl border border-white/14 bg-white/5 py-3.5 px-4 text-sm text-[#F7F3EC] placeholder:text-[#B6ADA4]/50 focus:border-[#D9B37C] focus:outline-none focus:ring-1 focus:ring-[#D9B37C]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-[#C66B7D] via-[#D58C87] to-[#D9B37C] py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#09080A] transition-all duration-300 hover:brightness-110 hover:shadow-[0_10px_30px_rgba(217,179,124,0.3)] cursor-pointer"
              >
                Unlock Early Access
              </button>

              <p className="text-center text-[11px] text-[#B6ADA4]/70">
                By joining, you agree to receive updates from Alicia Keys. Unsubscribe anytime.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
