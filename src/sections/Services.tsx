import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { serviceCategories } from '../config/services'
import { useBooking } from '../lib/booking'

export function Services() {
  const [active, setActive] = useState(0)
  const booking = useBooking()
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const category = serviceCategories[active]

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
    <section id="services" aria-labelledby="services-title" className="py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title={
              <>
                Our menu of <em className="text-rose">care</em>
              </>
            }
            intro="Choose a service and send us a request on WhatsApp. Not sure what you need? Message us and we’ll help you decide."
          />
        </div>

        <Reveal className="mt-12">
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
                  className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium whitespace-nowrap transition-colors ${
                    selected ? 'border-plum bg-plum text-ivory' : 'border-plum/15 text-plum/80 hover:border-plum/40 hover:text-plum'
                  }`}
                >
                  {c.title}
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${category.id}`}
            className="mt-10"
          >
            <AnimatePresence mode="wait">
              <m.div
                key={category.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:gap-16"
              >
                <div>
                  <h3 className="font-display text-4xl text-plum">{category.title}</h3>
                  <p className="mt-3 max-w-xs leading-relaxed text-muted">{category.intro}</p>
                </div>

                <div>
                <ul className="divide-y divide-plum/10 border-y border-plum/10">
                  {category.services.map((s) => (
                    <li key={s.name} className="grid gap-x-6 gap-y-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
                      <div>
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <h4 className="text-lg font-semibold text-plum">{s.name}</h4>
                          <span className={`text-sm ${s.price ? 'font-semibold text-rose' : 'text-muted italic'}`}>
                            {s.price ?? 'Price on request'}
                          </span>
                        </div>
                        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">{s.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => booking.open(s.name)}
                        className="group inline-flex min-h-11 items-center gap-1.5 justify-self-start text-sm font-semibold text-plum sm:justify-self-end"
                        aria-label={`Book ${s.name}`}
                      >
                        <span className="border-b border-plum/30 pb-0.5 transition-colors group-hover:border-rose group-hover:text-rose">
                          Book
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-rose transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs leading-relaxed text-muted">
                  Prices depend on hair length, products and the look you choose. We’ll confirm the price with you on WhatsApp before your visit.
                </p>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
