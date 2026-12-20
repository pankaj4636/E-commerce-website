import { ArrowRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { serviceCategories } from '../config/services'
import { selectServiceCategory } from '../lib/categoryEvents'
import { publicUrl } from '../lib/publicUrl'

/** Quick visual entry points into the services menu. */
export function Categories() {
  return (
    <section aria-labelledby="categories-title" className="py-14 sm:py-20">
      <div className="container-page">
        <Reveal className="flex items-end justify-between gap-4">
          <h2 id="categories-title" className="text-2xl font-extrabold tracking-tight text-plum sm:text-3xl">
            Browse by <em className="text-rose">category</em>
          </h2>
          <a href="#services" className="hidden items-center gap-1.5 text-sm font-bold text-rose hover:text-rose-dark sm:inline-flex">
            All services <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="mt-8">
          <ul className="-mx-5 flex snap-x scroll-pl-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
            {serviceCategories.map((c) => (
              <li key={c.id} className="w-[7.5rem] shrink-0 snap-start sm:w-auto">
                <a
                  href="#services"
                  onClick={() => selectServiceCategory(c.id)}
                  className="group flex h-full flex-col items-center rounded-3xl border border-linen bg-white px-3 pt-5 pb-4 text-center transition-all hover:-translate-y-0.5 hover:border-rose-light hover:shadow-[0_18px_40px_-24px_rgb(184_59_94/0.5)]"
                >
                  <span className="block h-20 w-20 overflow-hidden rounded-full ring-4 ring-blush sm:h-24 sm:w-24">
                    {c.image ? (
                      <img src={publicUrl(c.image)} alt="" width={320} height={320} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <span className="block h-full w-full bg-blush" />
                    )}
                  </span>
                  <span className="mt-3 text-[0.8rem] font-bold tracking-wide text-plum uppercase sm:text-sm">{c.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
