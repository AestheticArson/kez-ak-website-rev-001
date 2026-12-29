import { useMemo, useState } from 'react'
import { ArrowUpRight, Disc3, Play, Search, Sparkles } from 'lucide-react'
import {
  OFFICIAL_LINKS,
  OFFICIAL_MEDIA,
  SINGLES_CATALOG,
  STUDIO_ALBUMS,
} from '../data/siteData'

const DECADES = ['All', '2020s', '2010s', '2000s']

export default function MusicPage({ onSelectAlbum, onOpenVideo }) {
  const [tab, setTab] = useState('all')
  const [decade, setDecade] = useState('All')
  const [query, setQuery] = useState('')

  const filteredAlbums = useMemo(() => {
    return STUDIO_ALBUMS.filter((a) => {
      const matchDecade = decade === 'All' || a.decade === decade
      const matchQuery =
        !query.trim() ||
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.accolade.toLowerCase().includes(query.toLowerCase())
      return matchDecade && matchQuery
    })
  }, [decade, query])

  const filteredSingles = useMemo(() => {
    return SINGLES_CATALOG.filter((s) => {
      const matchDecade = decade === 'All' || s.decade === decade
      const matchQuery =
        !query.trim() ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.tag.toLowerCase().includes(query.toLowerCase())
      return matchDecade && matchQuery
    })
  }, [decade, query])

  return (
    <div className="pt-28 pb-24">
      {/* Header Banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#19131C] via-[#121015] to-[#0B090D] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C66B7D]/20 blur-[110px]" />
          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D9B37C]">
                Discography &amp; Singles Vault
              </p>
              <h1 className="mt-2 font-serif text-5xl sm:text-6xl font-light text-[#F7F3EC]">
                The Music of Alicia Keys
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#B6ADA4]">
                Spanning 25 years from the 5× GRAMMY®-winning debut{' '}
                <span className="italic text-[#F7F3EC]">Songs in A Minor</span> to the 2026
                choral rendition of{' '}
                <span className="text-[#F7F3EC]">
                  If I Ain&apos;t Got You (with The New York Vocal Collective)
                </span>
                . Click any studio album to explore essential tracks and streaming links.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={OFFICIAL_LINKS.newReleaseStream}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors"
                >
                  Stream New Single <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenVideo}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#F2D5A7] hover:text-[#F2D5A7] transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Watch Live Film
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative flex items-center gap-4 rounded-2xl border border-white/12 bg-black/45 p-4 backdrop-blur-md">
                <img
                  src={OFFICIAL_MEDIA.siam25Vinyl}
                  alt="Songs in A Minor 25th Anniversary"
                  className="h-24 w-24 rounded-xl object-cover"
                />
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.24em] text-[#F2D5A7]">
                    <Sparkles className="h-3 w-3" /> Collector Edition
                  </span>
                  <h2 className="mt-1 font-serif text-xl text-[#F7F3EC]">
                    Songs in A Minor (25th)
                  </h2>
                  <p className="text-xs text-[#B6ADA4] mt-0.5">18-Track 2-LP Vault Edition</p>
                  <a
                    href={OFFICIAL_LINKS.siam25Buy}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#D9B37C] hover:text-[#F2D5A7]"
                  >
                    Order Vinyl <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All (${filteredAlbums.length + filteredSingles.length})` },
              { id: 'albums', label: `Studio Albums (${filteredAlbums.length})` },
              { id: 'singles', label: `Singles & Collaborations (${filteredSingles.length})` },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#F7F3EC] text-[#09080A] font-semibold'
                    : 'border border-white/14 text-[#B6ADA4] hover:border-[#D9B37C]/50 hover:text-[#F7F3EC]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.03] p-1">
              {DECADES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDecade(d)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    decade === d
                      ? 'bg-[#D9B37C] text-[#09080A] font-semibold'
                      : 'text-[#B6ADA4] hover:text-[#F7F3EC]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B6ADA4]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search albums or singles..."
                className="w-full rounded-full border border-white/14 bg-white/[0.04] py-2 pl-10 pr-4 text-xs sm:text-sm text-[#F7F3EC] placeholder:text-[#B6ADA4]/60 focus:border-[#D9B37C] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Studio Albums Grid */}
        {(tab === 'all' || tab === 'albums') && (
          <div className="mt-12">
            <div className="mb-6 flex items-center gap-2.5">
              <Disc3 className="h-4 w-4 text-[#D9B37C]" />
              <h2 className="text-xs uppercase tracking-[0.26em] text-[#D9B37C]">
                Studio Albums
              </h2>
            </div>

            {filteredAlbums.length === 0 ? (
              <p className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-[#B6ADA4]">
                No studio albums match your current filter.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredAlbums.map((album) => (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => onSelectAlbum(album)}
                    className="group rounded-3xl border border-white/10 bg-[#121015] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B37C]/45 hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)] cursor-pointer"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src={album.cover}
                        alt={album.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute right-3 top-3 rounded-full bg-black/65 px-3 py-1 font-mono text-[11px] text-[#F2D5A7] backdrop-blur-md">
                        {album.year}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#C66B7D]">
                        {album.badge}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-medium text-[#F7F3EC] group-hover:text-[#F2D5A7] transition-colors">
                        {album.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#B6ADA4]">{album.accolade}</p>
                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#B6ADA4]/80">
                        {album.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Singles Grid */}
        {(tab === 'all' || tab === 'singles') && (
          <div className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xs uppercase tracking-[0.26em] text-[#D9B37C]">
                Singles &amp; Collaborations
              </h2>
              <a
                href={OFFICIAL_LINKS.spotifyArtist}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#B6ADA4] hover:text-[#F2D5A7]"
              >
                Open on Spotify <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {filteredSingles.length === 0 ? (
              <p className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-[#B6ADA4]">
                No singles match your current filter.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredSingles.map((single) => (
                  <a
                    key={single.id}
                    href={single.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121015]/85 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9B37C]/45"
                  >
                    <div>
                      <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10">
                        <img
                          src={single.cover}
                          alt={single.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em] text-[#F2D5A7] backdrop-blur-md">
                          {single.tag}
                        </span>
                      </div>
                      <h3 className="mt-3.5 font-serif text-xl leading-snug text-[#F7F3EC] group-hover:text-[#F2D5A7] transition-colors">
                        {single.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-[11px] text-[#B6ADA4]">
                      <span className="font-mono">{single.year}</span>
                      <span className="inline-flex items-center gap-1 uppercase tracking-[0.18em] group-hover:text-[#F2D5A7]">
                        Listen <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
