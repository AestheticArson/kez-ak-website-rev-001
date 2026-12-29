import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, Sparkles, X } from 'lucide-react'
import { OFFICIAL_LINKS, WORLD_OF_AK } from '../data/siteData'

export default function Navbar({ onOpenLoversRose }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [worldMenuOpen, setWorldMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setWorldMenuOpen(false)
  }, [location.pathname])

  const navLinkClass = ({ isActive }) =>
    `text-xs uppercase tracking-[0.22em] transition-colors duration-200 ${
      isActive ? 'text-[#F2D5A7]' : 'text-[#F7F3EC]/75 hover:text-[#F7F3EC]'
    }`

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#09080A]/88 backdrop-blur-xl border-b border-white/8 py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#09080A]/85 via-[#09080A]/35 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Alicia Keys Home"
          >
            <span className="font-serif text-xl sm:text-2xl font-medium tracking-[0.3em] text-[#F7F3EC] transition-colors group-hover:text-[#F2D5A7]">
              ALICIA KEYS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/music" className={navLinkClass}>
              Music
            </NavLink>

            {/* The World of AK dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setWorldMenuOpen(true)}
              onMouseLeave={() => setWorldMenuOpen(false)}
            >
              <div className="flex items-center gap-1">
                <NavLink to="/world" className={navLinkClass}>
                  The World of AK
                </NavLink>
                <button
                  type="button"
                  onClick={() => setWorldMenuOpen((v) => !v)}
                  aria-label="Toggle The World of AK menu"
                  className="text-[#F7F3EC]/60 hover:text-[#F2D5A7] transition-colors p-0.5"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      worldMenuOpen ? 'rotate-180 text-[#F2D5A7]' : ''
                    }`}
                  />
                </button>
              </div>

              {worldMenuOpen && (
                <div className="absolute left-1/2 top-full pt-4 -translate-x-1/2 w-[420px]">
                  <div className="rounded-2xl border border-white/10 bg-[#121015]/96 backdrop-blur-2xl p-4 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
                    <div className="mb-3 flex items-center justify-between border-b border-white/8 pb-2.5 px-2">
                      <span className="text-[10px] uppercase tracking-[0.26em] text-[#D9B37C]">
                        Ecosystem & Impact
                      </span>
                      <Link
                        to="/world"
                        className="text-[11px] text-[#F7F3EC]/70 hover:text-[#F2D5A7] transition-colors"
                      >
                        Explore All →
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {WORLD_OF_AK.map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-white/6"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#F7F3EC] group-hover:text-[#F2D5A7] transition-colors">
                              {item.name}
                            </div>
                            <div className="text-[11px] text-[#B6ADA4]">
                              {item.category}
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#B6ADA4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D9B37C]" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/tour" className={navLinkClass}>
              Tour
            </NavLink>

            <a
              href={OFFICIAL_LINKS.shop}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.22em] text-[#F7F3EC]/75 hover:text-[#F2D5A7] transition-colors"
            >
              Shop
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenLoversRose}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#C66B7D]/55 bg-[#C66B7D]/15 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F3EC] backdrop-blur-md transition-all duration-300 hover:border-[#F2D5A7] hover:bg-[#C66B7D]/30 hover:shadow-[0_0_24px_rgba(198,107,125,0.35)] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F2D5A7]" />
              Lovers Rose
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] hover:border-[#D9B37C]/60 transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#09080A]/97 backdrop-blur-2xl pt-24 pb-10 px-6 overflow-y-auto lg:hidden">
          <div className="mx-auto max-w-md flex flex-col gap-6">
            <div className="flex flex-col gap-4 border-b border-white/10 pb-6">
              {[
                { label: 'Home', to: '/' },
                { label: 'Music & Vault', to: '/music' },
                { label: 'The World of AK', to: '/world' },
                { label: 'Tour & Stage', to: '/tour' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `font-serif text-3xl tracking-wide transition-colors ${
                      isActive ? 'text-[#F2D5A7]' : 'text-[#F7F3EC]/85 hover:text-[#F2D5A7]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={OFFICIAL_LINKS.shop}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-serif text-3xl text-[#F7F3EC]/85 hover:text-[#F2D5A7]"
              >
                Official Shop
                <ArrowUpRight className="h-5 w-5 text-[#D9B37C]" />
              </a>
            </div>

            <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-[#D9B37C]">
                World of AK Direct Links
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {WORLD_OF_AK.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-white/10 bg-white/4 px-3.5 py-2.5 text-xs text-[#F7F3EC]/85 hover:border-[#D9B37C]/50 hover:text-[#F2D5A7]"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenLoversRose()
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C66B7D] to-[#D9B37C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#09080A]"
            >
              <Sparkles className="h-4 w-4" />
              Be The First To Listen — Lovers Rose
            </button>
          </div>
        </div>
      )}
    </>
  )
}
