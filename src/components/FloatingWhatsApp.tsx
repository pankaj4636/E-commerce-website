import { useEffect, useState } from 'react'
import { WhatsAppIcon } from './icons'
import { useBooking } from '../lib/booking'

/** Persistent booking shortcut, shown once the visitor scrolls past the hero. */
export function FloatingWhatsApp() {
  const booking = useBooking()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => booking.open()}
      aria-label="Book an appointment on WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex h-14 items-center gap-2 rounded-full bg-[#1f8f4e] pr-5 pl-4 text-white shadow-[0_12px_30px_-10px_rgb(31_143_78/0.7)] transition-all duration-300 hover:bg-[#187a42] sm:right-6 sm:bottom-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="text-sm font-semibold">Book</span>
    </button>
  )
}
