import { useEffect } from 'react'
import { ArrowUpRight, Disc3, Music2, X } from 'lucide-react'
import { OFFICIAL_LINKS } from '../data/siteData'

export default function AlbumDrawer({ album, onClose }) {
  useEffect(() => {
    if (!album) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [album, onClose])

  if (!album) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/78 backdrop-blur-lg"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${album.title} album details`}
    >
      <div
        className="relative h-full w-full max-w-xl overflow-y-auto border-l border-white/10 bg-[#110F14] p-6 sm:p-9 shadow-[0_0_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#D9B37C]">
            <Disc3 className="h-4 w-4" />
            Studio Archive · {album.year}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close album details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] hover:border-[#F2D5A7] hover:text-[#F2D5A7] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row gap-6 items-start">
          <div className="relative w-44 sm:w-48 shrink-0 overflow-hidden rounded-2xl border border-white/12 shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
            <img
              src={album.cover}
              alt={album.title}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="flex-1">
            <span className="inline-block rounded-full border border-[#D9B37C]/35 bg-[#D9B37C]/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#F2D5A7]">
              {album.badge}
            </span>
            <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#F7F3EC] leading-tight">
              {album.title}
            </h3>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#C66B7D]">
              {album.accolade}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#B6ADA4]">
              {album.description}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <h4 className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#D9B37C]">
            <Music2 className="h-3.5 w-3.5" />
            Essential Tracks
          </h4>
          <ol className="divide-y divide-white/8 rounded-2xl border border-white/8 bg-white/[0.02]">
            {album.tracks.map((track, idx) => (
              <li
                key={track}
                className="flex items-center justify-between px-4 py-3 text-sm text-[#F7F3EC]/90 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-5 font-mono text-xs text-[#B6ADA4]/60">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{track}</span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B6ADA4]/60">
                  AK
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={album.streamUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F7F3EC] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#09080A] hover:bg-[#F2D5A7] transition-colors"
          >
            Stream Album <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={OFFICIAL_LINKS.shop}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F3EC] hover:border-[#D9B37C] hover:text-[#F2D5A7] transition-colors"
          >
            Shop Vinyl <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}
