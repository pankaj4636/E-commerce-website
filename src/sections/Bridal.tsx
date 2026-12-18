import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { Button } from '../components/Button'
import { WhatsAppIcon } from '../components/icons'
import { featurePhotos } from '../config/gallery'
import { useBooking } from '../lib/booking'

const steps = [
  { title: 'Share your dates', text: 'Tell us about your functions, your outfit and the look you have in mind.' },
  { title: 'Plan the look together', text: 'We suggest makeup, hair and draping that suit you and the occasion.' },
  { title: 'Relax on the day', text: 'Arrive, sit back, and let us get you ready for the photographs.' },
]

export function Bridal() {
  const booking = useBooking()
  return (
    <section id="bridal" aria-labelledby="bridal-title" className="py-6 sm:py-10">
      <div className="container-page">
      <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] bg-plum px-6 py-14 text-ivory sm:px-12 sm:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-16 lg:py-20">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="arch absolute inset-0 -translate-x-4 translate-y-4 border border-rose-light/40 sm:-translate-x-6 sm:translate-y-6" aria-hidden="true" />
          <div className="arch relative aspect-[4/5] overflow-hidden">
            <Photo {...featurePhotos.bridal} tone={4} sizes="(min-width: 1024px) 40vw, 90vw" />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            id="bridal-title"
            tone="light"
            eyebrow="Bridal & occasions"
            title={
              <>
                For the days you’ll <em className="text-rose-light">remember</em>.
              </>
            }
            intro="Weddings, engagements, receptions, festivals. Message us early in wedding season so we can keep your dates free."
          />
          <ol className="mt-12 space-y-7">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="flex gap-6">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose text-sm font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="text-base font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ivory/65">{s.text}</p>
                  </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12">
            <Button variant="light" className="px-7" onClick={() => booking.open('Bridal makeup')}>
              <WhatsAppIcon className="h-4.5 w-4.5" />
              Enquire about bridal makeup
            </Button>
          </Reveal>
        </div>
      </div>
      </div>
    </section>
  )
}
