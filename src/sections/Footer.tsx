import { ArrowUpRight } from 'lucide-react'
import { Logo } from '../components/Logo'
import { navLinks } from '../components/Header'
import { site } from '../config/site'
import { usesStockPhotos } from '../config/gallery'
import { enquiryMessage, whatsappLink } from '../lib/whatsapp'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-plum text-ivory">
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
              {site.address.plusCode}, {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="eyebrow text-ivory/50">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-ivory/80 hover:text-ivory">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow text-ivory/50">Elsewhere</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={site.maps.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ivory/80 hover:text-ivory">
                  Google Maps <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              {site.whatsappDisplay && (
                <li>
                  <a href={whatsappLink(enquiryMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ivory/80 hover:text-ivory">
                    WhatsApp {site.whatsappDisplay} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              )}
              {site.instagram && (
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ivory/80 hover:text-ivory">
                    Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              )}
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="text-ivory/80 hover:text-ivory">
                    {site.phone}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 text-xs text-ivory/40 sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}, Lucknow.
          </p>
          {usesStockPhotos && (
            <p>
              Preview images are free stock photos from{' '}
              <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ivory/70">
                Unsplash
              </a>{' '}
              and will be replaced with the parlour’s own photos.
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
