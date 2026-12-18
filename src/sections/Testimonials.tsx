import { ArrowUpRight, Info } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { testimonials } from '../config/testimonials'
import { site } from '../config/site'

export function Testimonials() {
  const hasPlaceholders = testimonials.some((t) => t.isPlaceholder)

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-sand py-16 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="reviews-title"
            eyebrow="Reviews"
            title={
              <>
                In our clients’ <em className="text-rose">words</em>
              </>
            }
          />
          <Reveal>
            <a
              href={site.maps.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-plum"
            >
              <span className="border-b border-plum/30 pb-0.5 group-hover:border-rose group-hover:text-rose">
                Read our {site.googleReviewCount} reviews on Google
              </span>
              <ArrowUpRight className="h-4 w-4 text-rose" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        {hasPlaceholders && (
          <Reveal>
            <p className="mt-8 inline-flex items-start gap-2.5 rounded-2xl bg-white px-4 py-3 text-sm text-plum">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-rose" aria-hidden="true" />
              Sample layout: these cards will show real customer reviews once they are supplied.
            </p>
          </Reveal>
        )}

        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 0.08} className="relative flex h-full flex-col rounded-3xl bg-white p-8">
                {t.isPlaceholder && (
                  <span className="eyebrow absolute top-6 right-6 rounded-full border border-rose/30 px-2.5 py-1 text-[0.6rem] text-rose">
                    Sample
                  </span>
                )}
                <span className="font-display text-6xl leading-none text-rose-light" aria-hidden="true">
                  “
                </span>
                <blockquote className={`mt-2 flex-1 font-display text-[1.35rem] leading-snug ${t.isPlaceholder ? 'text-plum/55 italic' : 'text-plum'}`}>
                  {t.quote}
                </blockquote>
                <p className="mt-8 border-t border-plum/10 pt-5 text-sm">
                  <span className="font-semibold text-plum">{t.name}</span>
                  <span className="text-muted"> · {t.context}</span>
                </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
