import { Reveal } from '../components/Reveal'
import { Button, LinkButton } from '../components/Button'
import { WhatsAppIcon, SkylarkMark } from '../components/icons'
import { useBooking } from '../lib/booking'
import { enquiryMessage, whatsappLink } from '../lib/whatsapp'

export function CtaBand() {
  const booking = useBooking()
  return (
    <section aria-labelledby="cta-title" className="py-16 sm:py-24">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-rose px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <SkylarkMark className="absolute -top-6 -left-10 h-40 w-80 text-white/10" />
          <SkylarkMark className="absolute -right-12 -bottom-10 h-40 w-80 -scale-x-100 text-white/10" />
          <h2 id="cta-title" className="relative text-3xl font-extrabold tracking-tight sm:text-5xl">
            Book in under <em className="text-blush">a minute</em>
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-white/85">
            Choose a service and a time that suits you. We’ll confirm on WhatsApp.
          </p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="light" className="px-8" onClick={() => booking.open()}>
              <WhatsAppIcon className="h-4.5 w-4.5" />
              Book appointment
            </Button>
            <LinkButton href={whatsappLink(enquiryMessage)} external variant="ghost-light" className="px-8">
              Ask a question
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
