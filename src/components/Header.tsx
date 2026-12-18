import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { Button } from './Button'
import { useBooking } from '../lib/booking'

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#bridal', label: 'Bridal' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#visit', label: 'Visit' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const booking = useBooking()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled || menuOpen ? 'bg-ivory/95 shadow-[0_1px_0_rgb(46_26_36/0.08)] backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <a href="#top" aria-label="Skylark Beauty Parlour, back to top" onClick={() => setMenuOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative text-sm font-medium text-plum/80 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-rose after:transition-all hover:text-rose hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button className="min-h-10 px-4 sm:min-h-11 sm:px-5" onClick={() => booking.open()}>
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book appointment</span>
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-plum lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ivory lg:hidden"
          >
            <ul className="container-page flex flex-col pt-6">
              {navLinks.map((l, i) => (
                <li key={l.href} className="border-b border-plum/10">
                  <a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between py-5 font-display text-3xl text-plum"
                  >
                    {l.label}
                    <span className="font-sans text-xs text-muted">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="container-page mt-8 pb-10">
              <Button
                className="w-full"
                onClick={() => {
                  setMenuOpen(false)
                  booking.open()
                }}
              >
                Book appointment
              </Button>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
