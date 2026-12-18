import { m } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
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
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow flex items-center gap-3 text-rose"
          >
            <span className="hidden h-px w-8 bg-rose/60 sm:block" aria-hidden="true" />
            {site.tagline}
          </m.p>

          <m.h1
            id="hero-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.08 }}
            className="mt-6 font-display text-[3.3rem] leading-[0.95] font-medium text-plum sm:text-7xl lg:text-[5.6rem]"
          >
            Beauty that
            <br />
            feels like <em className="text-rose">you.</em>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.16 }}
            className="mt-7 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            Hair, skin, bridal makeovers and the little rituals in between, at a neighbourhood parlour in Arjunganj,
            Lucknow. Book your visit on WhatsApp in under a minute.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button onClick={() => booking.open()} className="px-7">
              <WhatsAppIcon className="h-4.5 w-4.5" />
              Book on WhatsApp
            </Button>
            <LinkButton href="#services" variant="outline" className="px-7">
              View services
            </LinkButton>
          </m.div>

          <m.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted"
          >
            {status && (
              <div className="flex items-center gap-2">
                <dt className="sr-only">Today</dt>
                <span className={`h-1.5 w-1.5 rounded-full ${today.closed ? 'bg-muted' : 'bg-emerald-600'}`} aria-hidden="true" />
                <dd>{status}</dd>
              </div>
            )}
            <div className="flex items-center gap-2">
              <dt className="sr-only">Location</dt>
              <MapPin className="h-4 w-4 text-rose" aria-hidden="true" />
              <dd>
                <a href="#visit" className="underline decoration-plum/20 underline-offset-4 hover:decoration-rose">
                  Arjunganj, Lucknow
                </a>
              </dd>
            </div>
          </m.dl>
        </div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none"
        >
          {/* Offset hairline arch — a nod to Lucknow's arched gateways */}
          <div className="arch absolute inset-0 translate-x-4 -translate-y-4 border border-gold/50 sm:translate-x-6 sm:-translate-y-6" aria-hidden="true" />
          <div className="arch relative aspect-[4/5] overflow-hidden bg-sand">
            <Photo {...featurePhotos.hero} tone={0} priority sizes="(min-width: 1024px) 40vw, 90vw" />
          </div>

          <a
            href={site.maps.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group absolute -bottom-6 -left-2 flex items-center gap-3 bg-ivory px-5 py-4 shadow-[0_18px_40px_-20px_rgb(46_26_36/0.45)] sm:-left-8"
          >
            <span className="font-display text-3xl leading-none text-plum">{site.googleReviewCount}</span>
            <span className="text-xs leading-snug text-muted">
              reviews on
              <br />
              <span className="font-semibold text-plum">Google Maps</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-rose transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </m.div>
      </div>
    </section>
  )
}
