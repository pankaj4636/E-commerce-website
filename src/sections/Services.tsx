import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { MessageCircleMore } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { Button } from '../components/Button'
import { serviceCategories } from '../config/services'
import { useBooking } from '../lib/booking'
import { onSelectServiceCategory } from '../lib/categoryEvents'
import { enquiryMessage, whatsappLink } from '../lib/whatsapp'
import { publicUrl } from '../lib/publicUrl'

export function Services() {
  const [active, setActive] = useState(0)
  const booking = useBooking()
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const category = serviceCategories[active]

  useEffect(
    () =>
      onSelectServiceCategory((id) => {
        const i = serviceCategories.findIndex((c) => c.id === id)
        if (i >= 0) setActive(i)
      }),
    [],
  )

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = serviceCategories.length - 1
    let next: number | null = null
    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="services" aria-labelledby="services-title" className="pt-6 pb-16 sm:pt-10 sm:pb-24">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title={
            <>
              Our menu of <em className="text-rose">care</em>
            </>
          }
          intro="Pick a service and send us a request on WhatsApp. Not sure what you need? Message us and we’ll help you choose."
        />

        <Reveal className="mt-10">
          <div
            role="tablist"
            aria-label="Service categories"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {serviceCategories.map((c, i) => {
              const selected = i === active
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  type="button"
                  id={`${baseId}-tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onTabKey}
                  className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-bold whitespace-nowrap transition-colors ${
                    selected ? 'bg-rose text-white' : 'border border-linen bg-white text-plum/80 hover:border-rose-light hover:text-rose'
                  }`}
                >
                  {c.title}
                </button>
              )
            })}
          </div>

          <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${category.id}`} className="mt-8">
            <AnimatePresence mode="wait">
              <m.div
                key={category.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-4 lg:grid-cols-[0.8fr_2fr] lg:gap-6"
              >
                <div className="flex flex-col rounded-3xl bg-blush p-6 sm:p-8">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    {category.image && (
                      <img src={publicUrl(category.image)} alt="" width={320} height={320} loading="lazy" className="h-16 w-16 rounded-full object-cover ring-4 ring-white lg:h-24 lg:w-24" />
                    )}
                    <h3 className="text-2xl font-extrabold tracking-tight text-plum lg:mt-2">{category.title}</h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{category.intro}</p>
                  <a
                    href={whatsappLink(enquiryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-rose hover:text-rose-dark lg:mt-auto lg:pt-6"
                  >
                    <MessageCircleMore className="h-4 w-4" aria-hidden="true" />
                    Ask us a question
                  </a>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2">
                  {category.services.map((s) => (
                    <li key={s.name} className="flex flex-col rounded-3xl border border-linen bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-26px_rgb(42_22_32/0.35)]">
                      <h4 className="text-lg font-bold text-plum">{s.name}</h4>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
                      <div className="mt-5 flex items-center justify-between gap-3">
                        <span className={`text-sm ${s.price ? 'text-lg font-extrabold text-plum' : 'font-semibold text-muted'}`}>
                          {s.price ?? 'Price on request'}
                        </span>
                        <Button className="min-h-10 px-5 text-xs shadow-none" onClick={() => booking.open(s.name)} aria-label={`Book ${s.name}`}>
                          Book
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </m.div>
            </AnimatePresence>
            <p className="mt-5 text-xs leading-relaxed text-muted lg:text-right">
              Prices depend on hair length, products and the look you choose. We’ll confirm the price with you on WhatsApp before your visit.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
