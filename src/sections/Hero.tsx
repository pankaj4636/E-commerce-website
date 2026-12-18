import { m } from 'motion/react'
import { ArrowUpRight, MapPin, Clock } from 'lucide-react'
import { Button, LinkButton } from '../components/Button'
import { Photo } from '../components/Photo'
import { WhatsAppIcon } from '../components/icons'
import { featurePhotos } from '../config/gallery'
import { site } from '../config/site'
import { useBooking } from '../lib/booking'
import { formatTime } from '../lib/whatsapp'
import { todayIndex } from '../lib/hours'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const booking = useBooking()
  const today = site.hours[todayIndex()]
  const status = today.closed ? 'Closed today' : today.closes ? `Open today until ${formatTime(today.closes)}` : null

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-22 pb-6 sm:pt-24">
      <div className="container-page">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="relative grid overflow-hidden rounded-[2rem] bg-blush lg:min-h-[36rem] lg:grid-cols-[1.05fr_1fr]"
        >
          {/* Photo: on top for phones, right half on desktop, fading into the blush card */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:order-last lg:aspect-auto">
            <Photo {...featurePhotos.hero} tone={0} priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-[center_30%]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blush to-transparent lg:inset-y-0 lg:left-0 lg:h-auto lg:w-40 lg:bg-gradient-to-r" aria-hidden="true" />
          </div>

          <div className="relative flex flex-col justify-center px-6 pt-2 pb-9 sm:px-10 sm:pb-12 lg:px-14 lg:py-16">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-rose px-3.5 py-1.5 text-[0.68rem] font-bold tracking-[0.14em] text-white uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Arjunganj, Lucknow
            </p>

            <h1 id="hero-title" className="mt-5 text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-plum sm:text-6xl lg:text-[4.2rem]">
              Beauty that feels <em className="text-rose">like you.</em>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Hair, skin, bridal makeovers and everyday care at {site.name}. Book your visit on WhatsApp in under a minute.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => booking.open()} className="px-7">
                <WhatsAppIcon className="h-4.5 w-4.5" />
                Book appointment
              </Button>
              <LinkButton href="#services" variant="outline" className="px-7">
                Explore services
              </LinkButton>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2.5 text-sm">
              {status && (
                <li className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-plum">
                  <Clock className="h-4 w-4 text-rose" aria-hidden="true" />
                  {status}
                </li>
              )}
              <li>
                <a
                  href={site.maps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-plum hover:text-rose"
                >
                  <span className="font-bold">{site.googleReviewCount}</span> reviews on Google
                  <ArrowUpRight className="h-4 w-4 text-rose" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </m.div>
      </div>
    </section>
  )
}
