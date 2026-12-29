import { useEffect } from 'react'
import { ExternalLink, X } from 'lucide-react'
import { OFFICIAL_LINKS } from '../data/siteData'

export default function VideoModal({ isOpen, onClose }) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-xl p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Live Performance Video"
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-white/12 bg-[#121015] shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#D9B37C]">
              Live Performance Theater
            </p>
            <h3 className="font-serif text-xl sm:text-2xl text-[#F7F3EC]">
              If I Ain&apos;t Got You (with The New York Vocal Collective)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={OFFICIAL_LINKS.newReleaseYouTubeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-[#F7F3EC]/80 hover:border-[#D9B37C] hover:text-[#F2D5A7] transition-colors"
            >
              YouTube <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F3EC] hover:border-[#D9B37C] hover:text-[#F2D5A7] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${OFFICIAL_LINKS.newReleaseYouTubeId}?autoplay=1&rel=0`}
            title="Alicia Keys - If I Ain't Got You (with The New York Vocal Collective)"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  )
}
