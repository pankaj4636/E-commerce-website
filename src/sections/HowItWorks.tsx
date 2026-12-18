import { CalendarClock, ListChecks, Send } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'

const steps = [
  { icon: ListChecks, title: 'Choose a service', text: 'Hair, skin, makeup, mehendi and more. Not sure? Pick “Not sure yet” and we’ll help.' },
  { icon: CalendarClock, title: 'Pick a date & time', text: 'Tell us when suits you. We’re open until 8 PM.' },
  { icon: Send, title: 'Send on WhatsApp', text: 'Your request opens in WhatsApp, ready to send. We reply to confirm your slot.' },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-sand py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="how-title"
          eyebrow="Booking"
          align="center"
          title={
            <>
              Book in <em className="text-rose">3 easy steps</em>
            </>
          }
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative rounded-3xl bg-white p-7 sm:p-8">
              <span className="absolute top-6 right-7 text-5xl leading-none font-extrabold text-blush" aria-hidden="true">
                {i + 1}
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-rose">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-plum">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
