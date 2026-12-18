/**
 * Gallery photographs.
 *
 * HOW TO ADD THE PARLOUR'S REAL PHOTOS
 * 1. Put the photos in `public/images/gallery/` (WebP or JPG, about
 *    1600px on the long side keeps the site fast).
 * 2. Set `src` below, e.g. src: '/images/gallery/bridal-1.webp'.
 * 3. Set `width` and `height` to the photo's pixel size so the layout
 *    doesn't jump while it loads.
 *
 * Items without a `src` show a clearly labelled placeholder tile.
 */

export type GalleryItem = {
  alt: string
  caption: string
  src?: string
  width?: number
  height?: number
  /** Shape of the tile in the grid. */
  shape: 'portrait' | 'square' | 'landscape'
}

export const gallery: GalleryItem[] = [
  { caption: 'Bridal makeover', alt: 'Bride after a bridal makeover at Skylark Beauty Parlour', shape: 'portrait' },
  { caption: 'Inside the parlour', alt: 'Interior of Skylark Beauty Parlour', shape: 'landscape' },
  { caption: 'Party makeup', alt: 'Party makeup look', shape: 'square' },
  { caption: 'Hairstyling', alt: 'Bridal bun hairstyle with flowers', shape: 'portrait' },
  { caption: 'Mehendi', alt: 'Mehendi design on hands', shape: 'square' },
  { caption: 'Engagement look', alt: 'Engagement makeup look', shape: 'portrait' },
  { caption: 'Styling station', alt: 'Styling chair and mirror at the parlour', shape: 'landscape' },
  { caption: 'Nails', alt: 'Manicured nails', shape: 'square' },
]

/** Photos used outside the gallery. Leave `src` empty for a placeholder. */
export const featurePhotos = {
  hero: { src: '', alt: 'A bride after her makeover at Skylark Beauty Parlour', caption: 'Hero photo' },
  about: { src: '', alt: 'Inside Skylark Beauty Parlour, Arjunganj', caption: 'Parlour photo' },
  bridal: { src: '', alt: 'Bridal makeover by Skylark Beauty Parlour', caption: 'Bridal photo' },
}
