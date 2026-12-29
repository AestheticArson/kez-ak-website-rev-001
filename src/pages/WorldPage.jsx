import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { WORLD_OF_AK } from '../data/siteData'

export default function WorldPage({ onOpenLoversRose }) {
  const featured = WORLD_OF_AK.filter((w) => w.featured)
  const others = WORLD_OF_AK.filter((w) => !w.featured)

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Intro */}
        <div className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#D9B37C]">
            Beyond the Stage
          </p>
          <h1 className="mt-2 font-serif text-5xl sm:text-6xl font-light text-[#F7F3EC] leading-tight">
            The World of AK
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#B6ADA4]">
            Music is only the beginning. Explore Alicia Keys&apos; creative universe spanning
            Broadway theater, independent holistic skincare, contemporary art curation, gender
            equity in music, and community-led philanthropy.
          </p>
        </div>

        {/* Flagship Feature Spreads */}
        <div className="mt-14 space-y-8">
          {featured.map((item, index) => (
            <article
              key={item.id}
              className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[#121015] shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
            >
              <div
                className={`lg:col-span-6 relative min-h-[280px] sm:min-h-[360px] overflow-hidden ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.headline}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${item.accent} lg:bg-none`} />
              </div>

              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
                <span className="inline-block w-fit rounded-full border border-[#D9B37C]/40 bg-[#D9B37C]/10 px-3.5 py-1 text-[10px] uppercase tracking-[0.24em] text-[#F2D5A7]">
                  {item.eyebrow}
                </span>
                <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#F7F3EC] leading-tight">
                  {item.headline}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B6ADA4]">
                  {item.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors"
                  >
                    {item.cta} <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {item.id === 'hells-kitchen' && (
                    <Link
                      to="/tour"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#F2D5A7] hover:text-[#F2D5A7] transition-colors"
                    >
                      North American Dates <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Culture & Impact Pillars */}
        <div className="mt-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C66B7D]">
                Art, Equity &amp; Purpose
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-light text-[#F7F3EC]">
                Foundations &amp; Cultural Institutions
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {others.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121015] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B37C]/45"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#D9B37C]">
                    {item.category} · {item.eyebrow}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 text-[#B6ADA4] group-hover:border-[#F2D5A7] group-hover:bg-[#F2D5A7] group-hover:text-[#09080A] transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-3xl font-medium text-[#F7F3EC] group-hover:text-[#F2D5A7] transition-colors">
                  {item.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B6ADA4]">
                  {item.description}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3EC]/85 group-hover:text-[#F2D5A7]">
                  {item.cta} <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Invitation */}
        <div className="mt-16 rounded-3xl border border-[#C66B7D]/30 bg-gradient-to-r from-[#1C1219] via-[#131015] to-[#171310] p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F2D5A7]">
              Stay Connected
            </p>
            <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-light text-[#F7F3EC]">
              Receive dispatches from every corner of AK&apos;s world.
            </h3>
          </div>
          <button
            type="button"
            onClick={onOpenLoversRose}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#C66B7D] to-[#D9B37C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#09080A] hover:brightness-110 transition-all cursor-pointer"
          >
            <Sparkles className="h-4 w-4" /> Join Lovers Rose
          </button>
        </div>
      </div>
    </div>
  )
}
