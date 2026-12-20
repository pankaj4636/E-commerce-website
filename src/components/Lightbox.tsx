import { useEffect, useRef } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../config/gallery'
import { Photo } from './Photo'
import { publicSrcSet, publicUrl } from '../lib/publicUrl'

type Props = {
  items: GalleryItem[]
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const isOpen = index !== null
  const count = items.length

  const prev = () => index !== null && onNavigate((index - 1 + count) % count)
  const next = () => index !== null && onNavigate((index + 1) % count)

  useEffect(() => {
    if (!isOpen) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const item = index !== null ? items[index] : null

  return (
    <AnimatePresence>
      {item && index !== null && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${index + 1} of ${count}: ${item.caption}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#1f1118]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            if (Math.abs(dx) > 50) (dx > 0 ? prev : next)()
            touchX.current = null
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-ivory sm:px-8">
            <p className="text-sm text-ivory/70" aria-live="polite">
              <span className="font-semibold text-ivory">{item.caption}</span>
              <span className="mx-2">·</span>
              {index + 1} / {count}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-ivory/10"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-8 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="wait" initial={false}>
              <m.figure
                key={index}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={`relative max-h-full ${
                  item.src ? '' : item.shape === 'landscape' ? 'aspect-[3/2] w-full max-w-4xl' : item.shape === 'square' ? 'aspect-square h-full max-h-[70vh]' : 'aspect-[4/5] h-full max-h-[75vh]'
                }`}
              >
                {item.src ? (
                  <img
                    src={publicUrl(item.src)}
                    srcSet={publicSrcSet(item.srcSet)}
                    sizes="90vw"
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="max-h-[78vh] w-auto object-contain"
                  />
                ) : (
                  <Photo alt={item.alt} caption={item.caption} tone={index} />
                )}
                {item.credit && (
                  <figcaption className="mt-2 text-center text-[0.7rem] text-ivory/50">
                    Stock photo by{' '}
                    <a href={item.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ivory">
                      {item.credit.author}
                    </a>{' '}
                    on Unsplash
                  </figcaption>
                )}
              </m.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-2 hidden h-12 w-12 items-center justify-center rounded-full text-ivory hover:bg-ivory/10 sm:left-6 sm:inline-flex"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-2 hidden h-12 w-12 items-center justify-center rounded-full text-ivory hover:bg-ivory/10 sm:right-6 sm:inline-flex"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex justify-center gap-4 pb-8 sm:hidden">
            <button type="button" onClick={prev} aria-label="Previous photo" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 text-ivory">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={next} aria-label="Next photo" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 text-ivory">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
