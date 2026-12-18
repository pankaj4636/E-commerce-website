import { ArrowUpRight } from 'lucide-react'
import { Logo } from '../components/Logo'
import { Button } from '../components/Button'
import { WhatsAppIcon } from '../components/icons'
import { navLinks } from '../components/Header'
import { site } from '../config/site'
import { usesStockPhotos } from '../config/gallery'
import { useBooking } from '../lib/booking'

export function Footer() {
  const booking = useBooking()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-plum text-ivory">
      <div className="container-page py-20 sm:py-24">
        <div className="flex flex-col items-start justify-between gap-10 border-b border-ivory/10 pb-16 lg:flex-row lg:items-end">
          <h2 className="max-w-xl font-display text-5xl leading-[1.02] font-medium sm:text-6xl">
            Ready when <em className="text-rose-light">you are.</em>
          </h2>
          <Button variant="light" className="px-8" onClick={() => booking.open()}>
            <WhatsAppIcon className="h-4.5 w-4.5" />
            Book your appointment
          </Button>
        </div>

        <div className="grid gap-12 pt-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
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
