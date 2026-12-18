import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { enquiryMessage, whatsappLink } from '../lib/whatsapp'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { Button, LinkButton } from '../components/Button'
import { WhatsAppIcon } from '../components/icons'
import { site } from '../config/site'
import { useBooking } from '../lib/booking'
import { groupedHours } from '../lib/hours'

export function Visit() {
  const booking = useBooking()
  const a = site.address

  return (
    <section id="visit" aria-labelledby="visit-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="visit-title"
          eyebrow="Visit us"
          title={
            <>
              Find us in <em className="text-rose">Arjunganj</em>
            </>
          }
          intro="Message us before you come so we can keep a chair ready for you."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="relative min-h-[22rem] overflow-hidden rounded-3xl bg-sand lg:min-h-full">
            <iframe
              title="Map showing Skylark Beauty Parlour in Arjunganj, Lucknow"
              src={site.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[15%]"
            />
          </Reveal>

          <Reveal className="rounded-3xl border border-linen bg-white p-7 sm:p-10">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                <span className="font-semibold text-plum">{site.name}</span>
                <br />
                <span className="text-muted">
                  {a.plusCode}, {a.street}
                  <br />
                  {a.locality}, {a.region} {a.postalCode}
                </span>
              </address>
            </div>

            {site.whatsappDisplay && (
              <div className="mt-8 flex gap-4">
                <WhatsAppIcon className="mt-1 h-5 w-5 shrink-0 text-rose" />
                <p>
                  <span className="font-semibold text-plum">WhatsApp enquiries</span>
                  <br />
                  <a href={whatsappLink(enquiryMessage)} target="_blank" rel="noopener noreferrer" className="text-muted underline decoration-plum/20 underline-offset-4 hover:text-rose">
                    {site.whatsappDisplay}
                  </a>
                </p>
              </div>
            )}

            <div className="mt-8 flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden="true" />
              <div className="w-full">
                <h3 className="font-semibold text-plum">Opening hours</h3>
                <table className="mt-3 w-full text-sm">
                  <caption className="sr-only">Opening hours by day</caption>
                  <tbody>
                    {groupedHours().map((g) => (
                      <tr key={g.label} className={g.includesToday ? 'font-semibold text-plum' : 'text-muted'}>
                        <th scope="row" className="py-1.5 pr-4 text-left font-[inherit]">
                          {g.label}
                          {g.includesToday && <span className="sr-only"> (includes today)</span>}
                        </th>
                        <td className="py-1.5 text-right tabular-nums">{g.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {site.hours.some((h) => !h.opens && !h.closed) && (
                  <p className="mt-3 text-xs text-muted">Please message us to confirm opening times before visiting.</p>
                )}
              </div>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <Button onClick={() => booking.open()}>
                <WhatsAppIcon className="h-4.5 w-4.5" />
                Book on WhatsApp
              </Button>
              <LinkButton href={site.maps.directionsUrl} external variant="outline">
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </LinkButton>
              {site.phone && (
                <LinkButton href={`tel:${site.phone.replace(/\s/g, '')}`} variant="outline" className="sm:col-span-2">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {site.phone}
                </LinkButton>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
