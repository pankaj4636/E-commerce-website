/**
 * Gallery photographs.
 *
 * ⚠️ The photos currently used are FREE STOCK PHOTOS from Unsplash
 * (https://unsplash.com/license), added so the design can be previewed.
 * They are NOT photos of Skylark Beauty Parlour or its clients.
 * Replace them with the parlour's own photos before launch.
 *
 * HOW TO ADD THE PARLOUR'S REAL PHOTOS
 * 1. Put the photos in `public/images/gallery/` (WebP or JPG, about
 *    1400px on the long side keeps the site fast). Optionally add a
 *    700px copy named `<name>-sm.webp` for faster loading on phones.
 * 2. Replace the `...stock('…')` entry with src/width/height, e.g.
 *    { src: '/images/gallery/bridal-1.webp', width: 1120, height: 1400, ... }
 * 3. Remove the `credit` field.
 *
 * Items without a `src` show a clearly labelled placeholder tile.
 */

export type PhotoCredit = { author: string; url: string }

export type GalleryItem = {
  alt: string
  caption: string
  src?: string
  srcSet?: string
  width?: number
  height?: number
  /** Stock photo attribution; remove once replaced by a real photo. */
  credit?: PhotoCredit
  /** Shape of the tile in the grid. */
  shape: 'portrait' | 'square' | 'landscape'
}

type StockName = keyof typeof stockLibrary

/** Free Unsplash photos stored in public/images/stock (1400px + 700px WebP). */
const stockLibrary = {
  'hero-bride': { w: 933, h: 1400, author: 'theweddingfocus', id: '1610173827043-9db50e0d8ef9' },
  'about-salon': { w: 787, h: 1400, author: 'bgoodpic', id: '1781450090585-1a511b7066d9' },
  'bridal-feature': { w: 932, h: 1400, author: 'ajay_gill8054', id: '1684868268327-7e5590bcfbd6' },
  'g-bridal-makeover': { w: 934, h: 1400, author: 'aayushrawat', id: '1600685890506-593fdf55949b' },
  'g-getting-ready': { w: 933, h: 1400, author: 'wolfart32', id: '1774814304885-bb5cc796a6c3' },
  'g-mehendi': { w: 935, h: 1400, author: 'lee_eddy', id: '1623217509141-6f735087b50c' },
  'g-nails': { w: 1400, h: 933, author: 'giorgiotrovato', id: '1632345031435-8727f6897d53' },
  'g-bridal-hairstyle': { w: 1120, h: 1400, author: 'theartiststidio', id: '1631549424057-403e75d68e2f' },
  'g-bridal-look': { w: 933, h: 1400, author: 'dollargill', id: '1570212773364-e30cd076539e' },
  'g-makeup-kit': { w: 1400, h: 935, author: 'fotografosamuelcruz', id: '1764269719546-afc8567db7c6' },
  'g-soft-glam': { w: 933, h: 1400, author: 'alexandermassph', id: '1773688189414-7637b9b138e1' },
  'g-hair-salon': { w: 933, h: 1400, author: 'unsplashbydan', id: '1695527081848-1e46c06e6458' },
} as const

function stock(name: StockName) {
  const p = stockLibrary[name]
  const scale = 700 / Math.max(p.w, p.h)
  return {
    src: `/images/stock/${name}.webp`,
    srcSet: `/images/stock/${name}-sm.webp ${Math.round(p.w * scale)}w, /images/stock/${name}.webp ${p.w}w`,
    width: p.w,
    height: p.h,
    credit: { author: `@${p.author}`, url: `https://unsplash.com/@${p.author}` },
  }
}

export const gallery: GalleryItem[] = [
  { ...stock('g-bridal-makeover'), caption: 'Bridal makeover', alt: 'Bride in red lehenga with gold jewellery and bridal makeup', shape: 'portrait' },
  { ...stock('g-getting-ready'), caption: 'Getting ready', alt: 'Makeup artist applying makeup to a bride', shape: 'portrait' },
  { ...stock('g-nails'), caption: 'Nails', alt: 'Manicure in progress at a nail station', shape: 'landscape' },
  { ...stock('g-bridal-hairstyle'), caption: 'Bridal hairstyling', alt: 'Bride with a styled bun and red roses in her hair', shape: 'portrait' },
  { ...stock('g-mehendi'), caption: 'Mehendi', alt: 'Hand with a detailed mehendi design', shape: 'portrait' },
  { ...stock('g-soft-glam'), caption: 'Soft glam', alt: 'Woman applying blush with a makeup brush', shape: 'portrait' },
  { ...stock('g-makeup-kit'), caption: 'Makeup station', alt: 'Makeup kit laid out on a vanity table', shape: 'landscape' },
  { ...stock('g-bridal-look'), caption: 'Bridal look', alt: 'Bride in red and gold bridal attire with dupatta', shape: 'portrait' },
  { ...stock('g-hair-salon'), caption: 'Hair styling', alt: 'Stylist working on a client in a bright salon', shape: 'portrait' },
]

/** Photos used outside the gallery. Leave `src` empty for a placeholder. */
export const featurePhotos = {
  hero: { ...stock('hero-bride'), alt: 'Bride in pink bridal attire and jewellery', caption: 'Hero photo' },
  about: { ...stock('about-salon'), alt: 'Salon interior with arched mirrors', caption: 'Parlour photo' },
  bridal: { ...stock('bridal-feature'), alt: 'Smiling bride in bridal makeup and jewellery', caption: 'Bridal photo' },
}

/** True while any stock photo is still in use (shows a small notice in the footer). */
export const usesStockPhotos = [...gallery, ...Object.values(featurePhotos)].some((p) => 'credit' in p && p.credit)
