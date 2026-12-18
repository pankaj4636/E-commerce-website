import { Ear, Sparkles, House } from 'lucide-react'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { featurePhotos } from '../config/gallery'

// PLACEHOLDER copy: adjust to the owner's own words once confirmed.
const values = [
  { icon: Ear, title: 'We listen first', text: 'Tell us what you like and what you don’t. Every service starts with a conversation.' },
  { icon: Sparkles, title: 'Suited to you', text: 'Looks and treatments chosen for your hair, skin and occasion, not a one-size routine.' },
  { icon: House, title: 'Close to home', text: 'A comfortable parlour in Arjunganj, easy to reach from Sarsawan and nearby.' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 sm:py-24">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative order-last mx-auto w-full max-w-md lg:order-first">
          <div className="arch aspect-[3/4] overflow-hidden rounded-b-3xl">
            <Photo {...featurePhotos.about} tone={1} sizes="(min-width: 1024px) 40vw, 90vw" />
          </div>
          <p className="absolute -right-2 bottom-10 hidden max-w-[11rem] rounded-2xl bg-rose px-5 py-4 font-display text-xl leading-snug text-white italic shadow-lg sm:block lg:-right-10">
            Arjunganj’s neighbourhood parlour
          </p>
        </Reveal>

        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About Skylark"
            title={
              <>
                A little parlour with <em className="text-rose">a lot</em> of care.
              </>
            }
            intro="Whether you’re dropping in for threading on the way home or getting ready for your wedding day, Skylark is a calm place to be looked after. We take our time, explain what we’re doing, and make sure you leave feeling like yourself, only brighter."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.08} className="rounded-3xl border border-linen bg-white p-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blush text-rose"><v.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" /></span>
                  <h3 className="mt-4 text-base font-bold text-plum">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
