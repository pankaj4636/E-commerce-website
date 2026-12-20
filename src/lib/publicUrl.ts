/**
 * Paths in src/config are written from the site root ("/images/…").
 * These helpers add Vite's base path so the site also works when hosted
 * in a sub-folder, e.g. GitHub Pages at /skylark-website/.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '')

export function publicUrl(path: string): string
export function publicUrl(path: string | undefined): string | undefined
export function publicUrl(path: string | undefined) {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path
  return base + path
}

export function publicSrcSet(srcSet: string | undefined) {
  return srcSet
    ?.split(',')
    .map((entry) => {
      const [url, ...descriptor] = entry.trim().split(/\s+/)
      return [publicUrl(url), ...descriptor].join(' ')
    })
    .join(', ')
}
