import { useMemo, useState } from 'react'
import { ArrowUpRight, Bell, Calendar, MapPin, Search, Ticket } from 'lucide-react'
import {
  HELLS_KITCHEN_TOUR_DATES,
  OFFICIAL_LINKS,
  OFFICIAL_MEDIA,
} from '../data/siteData'

const REGIONS = ['All', 'Northeast', 'Midwest', 'South', 'Southeast']

export default function TourPage({ onOpenLoversRose }) {
  const [region, setRegion] = useState('All')
  const [cityQuery, setCityQuery] = useState('')

  const filteredDates = useMemo(() => {
    return HELLS_KITCHEN_TOUR_DATES.filter((stop) => {
      const matchRegion = region === 'All' || stop.region === region
      const matchCity =
        !cityQuery.trim() ||
        stop.city.toLowerCase().includes(cityQuery.toLowerCase()) ||
        stop.venue.toLowerCase().includes(cityQuery.toLowerCase())
      return matchRegion && matchCity
    })
  }, [region, cityQuery])

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Studio Status Hero */}
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#121015] shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D9B37C]/40 bg-[#D9B37C]/10 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#D9B37C] animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#F2D5A7]">
                  Shows &amp; Appearances
                </span>
              </div>

              <h1 className="mt-5 font-serif text-4xl sm:text-6xl font-light text-[#F7F3EC] leading-tight">
                Currently Cookin&apos; in the Studio
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B6ADA4] max-w-lg">
                There are no additional solo appearances scheduled at this time. Please check back
                soon—or sign up for early alerts to be first in line when new Alicia Keys live
                dates are announced.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenLoversRose}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors cursor-pointer"
                >
                  <Bell className="h-4 w-4" />
                  Get Solo Tour Alerts
                </button>
                <a
                  href="#hells-kitchen-tour"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#F2D5A7] hover:text-[#F2D5A7] transition-colors"
                >
                  Hell&apos;s Kitchen Tour ↓
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px]">
              <img
                src={OFFICIAL_MEDIA.studioTourPhoto}
                alt="Alicia Keys Studio & Live"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#121015] via-transparent to-transparent hidden lg:block" />
            </div>
          </div>
        </section>

        {/* Hell's Kitchen North American Tour Schedule */}
        <section id="hells-kitchen-tour" className="mt-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C66B7D]">
                13× Tony® Nominated · GRAMMY® Winner · Best Musical Theater Album
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#F7F3EC]">
                Hell&apos;s Kitchen: North American Tour
              </h2>
              <p className="mt-2 text-sm text-[#B6ADA4] max-w-xl">
                Experience Alicia Keys&apos; hit Broadway musical live on tour across North
                America through 2026 &amp; 2027.
              </p>
            </div>

            <a
              href={OFFICIAL_LINKS.hellsKitchenTickets}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#C66B7D] to-[#D9B37C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:brightness-110 transition-all"
            >
              Official Tour Portal <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Region + Search Controls */}
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    region === r
                      ? 'bg-[#F7F3EC] text-[#09080A] font-semibold'
                      : 'border border-white/14 text-[#B6ADA4] hover:border-[#D9B37C]/50 hover:text-[#F7F3EC]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="relative sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B6ADA4]" />
              <input
                type="text"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder="Filter by city or venue..."
                className="w-full rounded-full border border-white/14 bg-white/[0.04] py-2.5 pl-10 pr-4 text-xs sm:text-sm text-[#F7F3EC] placeholder:text-[#B6ADA4]/60 focus:border-[#D9B37C] focus:outline-none"
              />
            </div>
          </div>

          {/* Interactive Dates List */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#121015]/90 divide-y divide-white/8">
            {filteredDates.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#B6ADA4]">
                No scheduled tour stops match &ldquo;{cityQuery}&rdquo;.
              </div>
            ) : (
              filteredDates.map((stop) => (
                <div
                  key={stop.city}
                  className="grid grid-cols-1 gap-4 p-5 sm:px-8 sm:py-6 md:grid-cols-12 md:items-center transition-colors hover:bg-white/[0.03]"
                >
                  <div className="md:col-span-4 flex items-center gap-2.5 text-sm text-[#F2D5A7]">
                    <Calendar className="h-4 w-4 shrink-0 text-[#D9B37C]" />
                    <span className="font-medium">{stop.dates}</span>
                  </div>

                  <div className="md:col-span-5">
                    <div className="flex items-center gap-2 font-serif text-2xl text-[#F7F3EC]">
                      <MapPin className="h-4 w-4 text-[#C66B7D] shrink-0" />
                      {stop.city}
                    </div>
                    <p className="mt-0.5 pl-6 text-xs uppercase tracking-[0.16em] text-[#B6ADA4]">
                      {stop.venue}
                    </p>
                  </div>

                  <div className="md:col-span-3 flex items-center md:justify-end gap-3">
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#B6ADA4]">
                      {stop.region}
                    </span>
                    <a
                      href={OFFICIAL_LINKS.hellsKitchenTickets}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F3EC] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors"
                    >
                      <Ticket className="h-3.5 w-3.5" />
                      Get Tickets
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
