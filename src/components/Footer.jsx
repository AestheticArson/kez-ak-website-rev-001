import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Sparkles, X } from 'lucide-react'
import { OFFICIAL_LINKS, SOCIAL_LINKS, WORLD_OF_AK } from '../data/siteData'

const LEGAL_COPY = {
  'Cookie Policy':
    'This official Alicia Keys web experience uses essential technical storage to preserve your viewing preferences and does not sell personal browsing data. External links to streaming services, ticketing partners, and storefronts follow their respective cookie policies.',
  'Privacy Policy':
    'We respect your privacy. Any email address or city submitted for Lovers Rose early-listen alerts is used solely to share official music, stage, and release announcements from Alicia Keys and her team.',
  'Terms of Use':
    'All photography, album artwork, music recordings, trademarks, and brand marks presented on this website are the intellectual property of Alicia Keys / AK Worldwide and their respective rights holders. External ticket and vinyl purchases are fulfilled through authorized official partners.',
}

export default function Footer({ onOpenLoversRose }) {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [legalTitle, setLegalTitle] = useState(null)

  const handleQuickJoin = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setJoined(true)
    setEmail('')
  }

  return (
    <>
      <footer className="relative border-t border-white/10 bg-[#070608] pt-20 pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-16 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-5">
              <Link
                to="/"
                className="inline-block font-serif text-3xl tracking-[0.28em] text-[#F7F3EC]"
              >
                ALICIA KEYS
              </Link>
              <p className="max-w-md text-sm leading-relaxed text-[#B6ADA4]">
                17-time GRAMMY® Award-winning artist, songwriter, musician, producer, New York
                Times best-selling author, Broadway producer, entrepreneur, and global advocate.
              </p>

              <div className="pt-2">
                <p className="mb-2.5 text-[11px] uppercase tracking-[0.24em] text-[#D9B37C]">
                  Lovers Rose · Direct Dispatch
                </p>
                {joined ? (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D9B37C]/40 bg-[#D9B37C]/10 px-4 py-2.5 text-xs text-[#F2D5A7]">
                    <Check className="h-4 w-4" />
                    Subscribed — you&apos;ll be first to listen.
                  </div>
                ) : (
                  <form
                    onSubmit={handleQuickJoin}
                    className="flex max-w-md items-center gap-2 rounded-full border border-white/14 bg-white/[0.04] p-1.5 focus-within:border-[#D9B37C]/70"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email for first-listen access"
                      className="w-full bg-transparent px-4 py-2 text-xs sm:text-sm text-[#F7F3EC] placeholder:text-[#B6ADA4]/60 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-full bg-[#F7F3EC] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors cursor-pointer"
                    >
                      Join
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#D9B37C]">
                Navigate
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B6ADA4]">
                <li>
                  <Link to="/" className="hover:text-[#F7F3EC] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/music" className="hover:text-[#F7F3EC] transition-colors">
                    Music & Vault
                  </Link>
                </li>
                <li>
                  <Link to="/world" className="hover:text-[#F7F3EC] transition-colors">
                    The World of AK
                  </Link>
                </li>
                <li>
                  <Link to="/tour" className="hover:text-[#F7F3EC] transition-colors">
                    Tour & Stage
                  </Link>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.shop}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#F2D5A7] transition-colors"
                  >
                    Official Shop <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenLoversRose}
                    className="inline-flex items-center gap-1.5 text-[#C66B7D] hover:text-[#F2D5A7] transition-colors cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" /> Lovers Rose VIP
                  </button>
                </li>
              </ul>
            </div>

            {/* World of AK */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#D9B37C]">
                The World of AK
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B6ADA4]">
                {WORLD_OF_AK.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#F7F3EC] transition-colors"
                    >
                      {item.name}
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#D9B37C]">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm text-[#B6ADA4]">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#F2D5A7] transition-colors"
                    >
                      {s.name}
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#B6ADA4]/70">
            <p>© {new Date().getFullYear()} ALICIA KEYS. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              {Object.keys(LEGAL_COPY).map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setLegalTitle(title)}
                  className="hover:text-[#F7F3EC] transition-colors cursor-pointer"
                >
                  {title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {legalTitle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setLegalTitle(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/12 bg-[#141118] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="font-serif text-2xl text-[#F7F3EC]">{legalTitle}</h4>
              <button
                type="button"
                onClick={() => setLegalTitle(null)}
                aria-label="Close legal notice"
                className="rounded-full p-1.5 text-[#B6ADA4] hover:text-[#F7F3EC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#B6ADA4]">
              {LEGAL_COPY[legalTitle]}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
