import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Disc3,
  Headphones,
  MapPin,
  Play,
  Sparkles,
  Ticket,
} from 'lucide-react'
import {
  HELLS_KITCHEN_TOUR_DATES,
  LEGACY_STATS,
  OFFICIAL_LINKS,
  OFFICIAL_MEDIA,
  STUDIO_ALBUMS,
  WORLD_OF_AK,
} from '../data/siteData'

export default function HomePage({ onOpenVideo, onOpenLoversRose, onSelectAlbum }) {
  const featuredWorld = WORLD_OF_AK.filter((w) => w.featured)
  const ecosystemWorld = WORLD_OF_AK.filter((w) => !w.featured)
  const featuredAlbums = STUDIO_ALBUMS.slice(0, 6)
  const upcomingTour = HELLS_KITCHEN_TOUR_DATES.slice(0, 5)

  return (
    <div className="relative">
      {/* =========================================================
          1. CINEMATIC FULL-BLEED HERO ("LOVERS ROSE" ERA)
      ========================================================== */}
      <section className="relative min-h-[94vh] flex items-end overflow-hidden pt-28 pb-16 sm:pb-20">
        {/* Background Portrait */}
        <div className="absolute inset-0">
          <img
            src={OFFICIAL_MEDIA.heroPortrait}
            alt="Alicia Keys Editorial Portrait"
            className="h-full w-full object-cover object-top scale-[1.01] transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09080A] via-[#09080A]/70 to-[#09080A]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09080A] via-[#09080A]/30 to-transparent" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-[#C66B7D]/20 blur-[130px]" />
          <div className="pointer-events-none absolute right-10 top-1/4 h-72 w-72 rounded-full bg-[#D9B37C]/12 blur-[120px]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end">
            {/* Left Editorial Lockup */}
            <div className="lg:col-span-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C66B7D]/45 bg-[#09080A]/65 px-4 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C66B7D] animate-pulse" />
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#F2D5A7]">
                  Be The First To Listen · New Era
                </span>
              </div>

              <div className="mt-6">
                <img
                  src={OFFICIAL_MEDIA.loversRoseLogo}
                  alt="Lovers Rose — Alicia Keys"
                  className="h-24 sm:h-32 md:h-36 w-auto object-contain object-left drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
                />
              </div>

              <h1 className="sr-only">Alicia Keys — Lovers Rose Official Website</h1>

              <p className="mt-5 max-w-xl font-serif text-2xl sm:text-3xl font-light italic leading-snug text-[#F7F3EC]/92">
                Twenty-five years of timeless soul, now opening a luminous new chapter.
              </p>

              <p className="mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-[#B6ADA4]">
                Experience the new rendition of{' '}
                <span className="text-[#F7F3EC]">If I Ain&apos;t Got You</span> with The New York
                Vocal Collective, celebrate 25 years of{' '}
                <span className="text-[#F7F3EC]">Songs in A Minor</span>, and unlock early access
                to <span className="text-[#F2D5A7]">Lovers Rose</span>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenLoversRose}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C66B7D] via-[#D88B86] to-[#D9B37C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#09080A] shadow-[0_12px_36px_rgba(198,107,125,0.35)] transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  Be The First To Listen
                </button>

                <button
                  type="button"
                  onClick={onOpenVideo}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/8 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F7F3EC] backdrop-blur-md transition-all duration-300 hover:border-[#F2D5A7] hover:bg-white/14 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current text-[#F2D5A7]" />
                  Watch Performance
                </button>
              </div>
            </div>

            {/* Right Floating Now-Playing Card */}
            <div className="lg:col-span-5 lg:justify-self-end w-full max-w-md">
              <div className="group rounded-3xl border border-white/14 bg-[#121015]/80 p-5 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-[#D9B37C]/45">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#D9B37C]">
                    <Headphones className="h-3.5 w-3.5" />
                    New Release · Out Now
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#B6ADA4]">
                    2026
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/12">
                    <img
                      src={OFFICIAL_MEDIA.newReleaseArtwork}
                      alt="If I Ain't Got You with The New York Vocal Collective"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-serif text-xl sm:text-2xl leading-tight text-[#F7F3EC]">
                      If I Ain&apos;t Got You
                    </h2>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#B6ADA4] truncate">
                      With The New York Vocal Collective
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <a
                        href={OFFICIAL_LINKS.newReleaseStream}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#F2D5A7] hover:underline"
                      >
                        Listen Now <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <span className="text-white/20">|</span>
                      <button
                        type="button"
                        onClick={onOpenVideo}
                        className="inline-flex items-center gap-1 text-xs text-[#F7F3EC]/80 hover:text-[#F2D5A7] cursor-pointer"
                      >
                        <Play className="h-3 w-3 fill-current" /> Video
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. FEATURED RELEASES BENTO (NEW SINGLE + SIAM 25TH VINYL)
      ========================================================== */}
      <section className="relative py-20 sm:py-28 border-t border-white/8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D9B37C]">
                Featured Spotlight
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#F7F3EC]">
                Now Playing &amp; Collector Editions
              </h2>
            </div>
            <Link
              to="/music"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B6ADA4] hover:text-[#F2D5A7] transition-colors"
            >
              Explore Complete Catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Bento Card: New Release */}
            <div className="lg:col-span-7 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#17131C] via-[#121015] to-[#0D0B10] p-7 sm:p-10 flex flex-col justify-between group">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#C66B7D]/14 blur-3xl transition-opacity group-hover:opacity-100" />

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-7 items-center">
                <div className="sm:col-span-5">
                  <div className="relative overflow-hidden rounded-2xl border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                    <img
                      src={OFFICIAL_MEDIA.newReleaseArtwork}
                      alt="If I Ain't Got You Single Artwork"
                      className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7">
                  <span className="inline-block rounded-full border border-[#C66B7D]/45 bg-[#C66B7D]/12 px-3.5 py-1 text-[10px] uppercase tracking-[0.26em] text-[#F2D5A7]">
                    New Release
                  </span>
                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#F7F3EC]">
                    If I Ain&apos;t Got You
                  </h3>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.22em] text-[#D9B37C]">
                    With The New York Vocal Collective
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#B6ADA4]">
                    A soaring, choral reimagination of one of modern soul&apos;s most beloved
                    ballads—arranging Alicia&apos;s iconic piano and voice alongside the radiant
                    harmonies of The New York Vocal Collective.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={OFFICIAL_LINKS.newReleaseStream}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors"
                    >
                      Listen Now <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={onOpenVideo}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#D9B37C] hover:text-[#F2D5A7] transition-colors cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Watch Live
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Bento Card: Songs in A Minor 25th Anniversary Vinyl */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-[#D9B37C]/25 bg-gradient-to-br from-[#1B1512] via-[#131014] to-[#0B090C] p-7 sm:p-9 flex flex-col justify-between group">
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#D9B37C]/16 blur-3xl" />

              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B37C]/40 bg-[#D9B37C]/12 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#F2D5A7]">
                    <Disc3 className="h-3 w-3 animate-vinyl" />
                    25th Anniversary · 2-LP
                  </span>
                  <span className="font-mono text-xs text-[#B6ADA4]">2001 — 2026</span>
                </div>

                {/* Interactive Sleeve + Spinning Burnt-Orange Marbled Vinyl */}
                <div className="relative my-7 flex items-center justify-center py-2">
                  {/* Marbled vinyl record peeking right */}
                  <div className="relative flex items-center">
                    <div className="relative z-10 w-44 sm:w-48 overflow-hidden rounded-xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:-translate-x-3">
                      <img
                        src={OFFICIAL_MEDIA.siam25Vinyl}
                        alt="Songs in A Minor 25th Anniversary Vinyl"
                        className="aspect-square w-full object-cover"
                      />
                    </div>
                    <div
                      className="h-40 w-40 sm:h-44 sm:w-44 -ml-20 rounded-full border border-[#D9B37C]/40 shadow-[0_12px_35px_rgba(0,0,0,0.75)] transition-transform duration-700 group-hover:translate-x-4 animate-vinyl flex items-center justify-center"
                      style={{
                        background:
                          'radial-gradient(circle at 35% 35%, #d97736 0%, #8f3d16 32%, #29130b 58%, #6d2e14 78%, #1a0d08 100%)',
                      }}
                    >
                      <div className="h-28 w-28 rounded-full border border-white/10 flex items-center justify-center">
                        <div className="h-14 w-14 rounded-full bg-[#121015] border border-[#D9B37C]/60 flex items-center justify-center">
                          <div className="h-2.5 w-2.5 rounded-full bg-[#F2D5A7]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className="font-serif text-3xl font-medium text-[#F7F3EC]">
                  Songs in A Minor <span className="italic text-[#F2D5A7]">(25th Anniversary)</span>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B6ADA4]">
                  Expanded 18-track collector vinyl featuring rare original session vault tracks{' '}
                  <span className="text-[#F7F3EC]">&ldquo;Foolish Heart&rdquo;</span> and{' '}
                  <span className="text-[#F7F3EC]">&ldquo;Crazy (Mi Corazon)&rdquo;</span>.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/8 flex items-center justify-between">
                <a
                  href={OFFICIAL_LINKS.siam25Buy}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D9B37C] to-[#F2D5A7] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:brightness-110 transition-all"
                >
                  Buy Collector Vinyl <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectAlbum(STUDIO_ALBUMS[0])}
                  className="text-xs uppercase tracking-[0.18em] text-[#B6ADA4] hover:text-[#F2D5A7] transition-colors cursor-pointer"
                >
                  Tracklist →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. WIDESCREEN PERFORMANCE THEATER
      ========================================================== */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <button
            type="button"
            onClick={onOpenVideo}
            className="group relative block w-full overflow-hidden rounded-[2rem] border border-white/12 bg-[#121015] text-left shadow-[0_30px_90px_rgba(0,0,0,0.7)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D9B37C]"
          >
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
              <img
                src={OFFICIAL_MEDIA.performanceStill}
                alt="Watch If I Ain't Got You Live Performance"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09080A] via-[#09080A]/35 to-[#09080A]/25" />

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#F2D5A7]/60 bg-[#09080A]/55 backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-[#F2D5A7] group-hover:text-[#09080A] shadow-[0_0_60px_rgba(217,179,124,0.35)]">
                  <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-current" />
                </div>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#F2D5A7]">
                    Official Live Performance Film
                  </span>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-4xl lg:text-5xl font-light text-[#F7F3EC]">
                    If I Ain&apos;t Got You{' '}
                    <span className="italic text-[#F7F3EC]/80">
                      (with The New York Vocal Collective)
                    </span>
                  </h2>
                </div>
                <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/25 bg-black/45 px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-[#F7F3EC] backdrop-blur-md group-hover:border-[#F2D5A7] group-hover:text-[#F2D5A7] transition-colors">
                  Watch Performance Now
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* =========================================================
          4. CURATED DISCOGRAPHY SHELF
      ========================================================== */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D9B37C]">
                The Sonic Archive
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#F7F3EC]">
                Iconic Studio Albums
              </h2>
            </div>
            <Link
              to="/music"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#D9B37C] hover:text-[#F2D5A7] transition-colors"
            >
              All 9 Albums &amp; 16 Singles <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredAlbums.map((album) => (
              <button
                key={album.id}
                type="button"
                onClick={() => onSelectAlbum(album)}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121015] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B37C]/45 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6)] cursor-pointer"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                  <img
                    src={album.cover}
                    alt={album.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute right-3 top-3 rounded-full bg-black/65 px-3 py-1 text-[10px] font-mono tracking-widest text-[#F2D5A7] backdrop-blur-md">
                    {album.year}
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#C66B7D]">
                      {album.badge}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-medium text-[#F7F3EC] group-hover:text-[#F2D5A7] transition-colors">
                      {album.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#B6ADA4]">{album.accolade}</p>
                  </div>
                  <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#B6ADA4] transition-all group-hover:border-[#D9B37C] group-hover:bg-[#D9B37C] group-hover:text-[#09080A]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. THE WORLD OF AK (ANNOUNCEMENTS & ECOSYSTEM)
      ========================================================== */}
      <section className="py-20 sm:py-28 border-t border-white/8 bg-gradient-to-b from-[#0C0A0E] via-[#09080A] to-[#09080A]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#D9B37C]">
                Announcements &amp; Ventures
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#F7F3EC]">
                The World of AK
              </h2>
            </div>
            <Link
              to="/world"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B6ADA4] hover:text-[#F2D5A7] transition-colors"
            >
              Inside Every Initiative <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Flagship Pair: Hell's Kitchen & Keys Soulcare */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredWorld.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121015] flex flex-col justify-between transition-all duration-300 hover:border-[#D9B37C]/45"
              >
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.headline}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${item.accent}`} />
                  <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/55 px-3.5 py-1 text-[10px] uppercase tracking-[0.24em] text-[#F2D5A7] backdrop-blur-md">
                    {item.eyebrow}
                  </span>
                </div>

                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#F7F3EC]">
                      {item.headline}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B6ADA4]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F7F3EC] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors"
                    >
                      {item.cta} <ArrowUpRight className="h-4 w-4" />
                    </a>
                    {item.id === 'hells-kitchen' && (
                      <Link
                        to="/tour"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#F2D5A7] hover:underline"
                      >
                        See 2026–27 Dates <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Pillar Ecosystem Strip */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemWorld.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121015]/85 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D9B37C]/45 hover:bg-[#16131B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#D9B37C]">
                      {item.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#B6ADA4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2D5A7]" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#F7F3EC] group-hover:text-[#F2D5A7] transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#B6ADA4]">
                    {item.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F3EC]/80 group-hover:text-[#F2D5A7]">
                  {item.cta} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. LIVE & ON STAGE (STUDIO STATUS + HELL'S KITCHEN DATES)
      ========================================================== */}
      <section className="py-20 sm:py-28 border-t border-white/8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            {/* Left Studio Dispatch */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl border border-white/10 bg-[#121015] flex flex-col justify-between">
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={OFFICIAL_MEDIA.studioTourPhoto}
                  alt="Alicia Keys in the studio"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121015] via-[#121015]/30 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#D9B37C]/40 bg-black/65 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#D9B37C] animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#F2D5A7]">
                    Shows &amp; Appearances
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F7F3EC]">
                    Currently Cookin&apos; in the Studio
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#B6ADA4]">
                    There are no additional solo appearances scheduled at this time. Join Lovers
                    Rose for first access when new concert dates and residency announcements drop.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenLoversRose}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-[#D9B37C]/50 bg-[#D9B37C]/10 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#F2D5A7] hover:bg-[#D9B37C] hover:text-[#09080A] transition-colors cursor-pointer"
                >
                  Notify Me of New Dates
                </button>
              </div>
            </div>

            {/* Right Hell's Kitchen North American Tour Preview */}
            <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#121015]/80 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.26em] text-[#C66B7D]">
                      On Stage Across North America
                    </p>
                    <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-light text-[#F7F3EC]">
                      Hell&apos;s Kitchen Tour Dates
                    </h3>
                  </div>
                  <Link
                    to="/tour"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#F2D5A7] hover:underline"
                  >
                    All {HELLS_KITCHEN_TOUR_DATES.length} Cities <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-4 divide-y divide-white/8">
                  {upcomingTour.map((stop) => (
                    <div
                      key={stop.city}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 group"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-base font-medium text-[#F7F3EC] group-hover:text-[#F2D5A7] transition-colors">
                          <MapPin className="h-3.5 w-3.5 text-[#D9B37C] shrink-0" />
                          {stop.city}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#B6ADA4] pl-5">
                          <span>{stop.venue}</span>
                          <span className="inline-flex items-center gap-1 text-[#D9B37C]/90">
                            <Calendar className="h-3 w-3" /> {stop.dates}
                          </span>
                        </div>
                      </div>
                      <a
                        href={OFFICIAL_LINKS.hellsKitchenTickets}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start sm:self-center rounded-full border border-white/18 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#F2D5A7] hover:bg-[#F2D5A7] hover:text-[#09080A] transition-colors"
                      >
                        <Ticket className="h-3.5 w-3.5" />
                        Tickets
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-[#B6ADA4]">
                  GRAMMY® Winner · Best Musical Theater Album
                </span>
                <Link
                  to="/tour"
                  className="inline-flex items-center gap-2 rounded-full bg-white/8 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F7F3EC] hover:bg-[#F2D5A7] hover:text-[#09080A] transition-colors"
                >
                  Full Tour Schedule <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. LEGACY STATS & EDITORIAL BIO
      ========================================================== */}
      <section className="py-20 sm:py-28 border-t border-white/8 bg-[#0D0B10]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 border-b border-white/10 pb-14">
            {LEGACY_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <div className="font-serif text-5xl sm:text-6xl font-light text-[#F2D5A7]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#F7F3EC]">
                  {stat.label}
                </div>
                <div className="text-xs text-[#B6ADA4]">{stat.detail}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C66B7D]">
                About Alicia
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-[#F7F3EC] leading-tight">
                A Force in Music, Stage &amp; Culture
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <p className="font-serif text-2xl sm:text-3xl font-light leading-relaxed text-[#F7F3EC]/92">
                Alicia Keys is a 17-time GRAMMY® Award-winning singer, songwriter, musician,
                producer, accomplished actress, New York Times best-selling author, film/television
                and Broadway producer, entrepreneur, and a powerful force in the world of activism.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/world"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#F2D5A7] hover:text-[#F2D5A7] transition-colors"
                >
                  Explore World of AK <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={OFFICIAL_LINKS.shop}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D9B37C]/40 bg-[#D9B37C]/10 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F2D5A7] hover:bg-[#D9B37C] hover:text-[#09080A] transition-colors"
                >
                  Visit Official Store <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
