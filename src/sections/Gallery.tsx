import { useState } from 'react'
import { Expand } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { Photo } from '../components/Photo'
import { Lightbox } from '../components/Lightbox'
import { gallery, usesStockPhotos } from '../config/gallery'

const aspect = { portrait: 'aspect-[4/5]', square: 'aspect-square', landscape: 'aspect-[3/2]' }

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title={
            <>
              Looks from <em className="text-rose">the chair</em>
            </>
          }
          intro="Bridal looks, party makeup, mehendi, hair and nails. Tap any photo to view it larger."
        />

        <ul className="mt-14 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {gallery.map((item, i) => (
            <li key={i} className="mb-3 break-inside-avoid sm:mb-5">
              <Reveal delay={(i % 3) * 0.06}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className={`group relative block w-full overflow-hidden rounded-2xl sm:rounded-3xl ${aspect[item.shape]}`}
                  aria-label={`Open photo: ${item.caption}`}
                >
                  <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    <Photo src={item.src} srcSet={item.srcSet} alt={item.alt} caption={item.caption} width={item.width} height={item.height} tone={i} sizes="(min-width: 1024px) 33vw, 50vw" />
                  </div>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-plum/60 to-transparent px-4 pt-10 pb-3 text-left text-sm font-medium text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {item.caption}
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
        {usesStockPhotos && (
          <p className="mt-6 text-xs text-muted">
            Sample images from Unsplash, shown for preview. The parlour’s own work will replace them.
          </p>
        )}
      </div>

      <Lightbox items={gallery} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </section>
  )
}
