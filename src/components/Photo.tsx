import { ImageIcon } from 'lucide-react'
import { publicSrcSet, publicUrl } from '../lib/publicUrl'

type PhotoProps = {
  src?: string
  srcSet?: string
  alt: string
  caption: string
  className?: string
  width?: number
  height?: number
  /** Background tone for the placeholder. */
  tone?: number
  priority?: boolean
  /** Accepted so config objects can be spread in; shown by the lightbox, not here. */
  credit?: unknown
  sizes?: string
}

const tones = ['bg-[#d9b8a8]', 'bg-[#c9a99a]', 'bg-[#bfa08f]', 'bg-[#d4bfae]', 'bg-[#b58f86]', 'bg-[#cdb3a1]']

/**
 * Shows a real photograph when `src` is set, otherwise an honest,
 * clearly labelled placeholder in the brand palette.
 */
export function Photo({ src, srcSet, alt, caption, className = '', width, height, tone = 0, priority, sizes }: PhotoProps) {
  if (src) {
    return (
      <img
        src={publicUrl(src)}
        srcSet={publicSrcSet(srcSet)}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={`${alt} (photo coming soon)`}
      className={`hatch relative flex h-full w-full flex-col items-center justify-center gap-2 text-plum/60 ${tones[tone % tones.length]} ${className}`}
    >
      <ImageIcon className="h-6 w-6" strokeWidth={1.25} aria-hidden="true" />
      <span className="eyebrow text-[0.6rem]">{caption}</span>
      <span className="text-[0.65rem] text-plum/50">Add real photo</span>
    </div>
  )
}
