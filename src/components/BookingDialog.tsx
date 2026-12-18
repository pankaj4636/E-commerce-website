import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { CheckCircle2, X } from 'lucide-react'
import { useBooking } from '../lib/booking'
import { serviceCategories } from '../config/services'
import { site } from '../config/site'
import { bookingMessage, enquiryMessage, whatsappLink, type BookingDetails } from '../lib/whatsapp'
import { WhatsAppIcon } from './icons'
import { Button, LinkButton } from './Button'

const NOT_SURE = 'Not sure yet – please advise'

function todayISO() {
  const d = new Date()
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

const field =
  'mt-2 block w-full min-h-12 rounded-none border-0 border-b border-plum/25 bg-transparent px-0 py-2 text-base text-plum placeholder:text-muted/60 focus:border-plum focus:ring-0 focus:outline-none'
const label = 'eyebrow text-[0.65rem] text-muted'

export function BookingDialog() {
  const { isOpen, presetService, close } = useBooking()
  const id = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstFieldRef = useRef<HTMLInputElement>(null)
  const [form, setForm] = useState<BookingDetails>({ name: '', service: '', date: '', time: '', note: '' })
  const [sentLink, setSentLink] = useState<string | null>(null)

  // Reset when opened, applying any preselected service
  useEffect(() => {
    if (!isOpen) return
    setSentLink(null)
    setForm((f) => ({ ...f, service: presetService || f.service }))
    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 60)
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [isOpen, presetService, close])

  // Keep keyboard focus inside the dialog
  const trapFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !dialogRef.current) return
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const update = (key: keyof BookingDetails) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const link = whatsappLink(bookingMessage(form))
    window.open(link, '_blank', 'noopener,noreferrer')
    setSentLink(link)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-plum/50 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-desc`}
            onKeyDown={trapFocus}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92dvh] w-full overflow-y-auto bg-ivory px-6 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:max-w-lg sm:px-10 sm:pt-10"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close booking form"
              className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full text-plum hover:bg-sand"
            >
              <X className="h-5 w-5" />
            </button>

            {sentLink ? (
              <div className="py-6 text-center" aria-live="polite">
                <CheckCircle2 className="mx-auto h-10 w-10 text-rose" strokeWidth={1.25} aria-hidden="true" />
                <h2 id={`${id}-title`} className="mt-5 font-display text-3xl text-plum">
                  Almost done
                </h2>
                <p id={`${id}-desc`} className="mx-auto mt-3 max-w-sm leading-relaxed text-muted">
                  WhatsApp has opened with your request. Press <strong className="text-plum">send</strong> there, and the parlour will
                  reply to confirm your slot.
                </p>
                <div className="mt-8 flex flex-col gap-3">
                  <LinkButton href={sentLink} external>
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    Open WhatsApp again
                  </LinkButton>
                  <Button variant="outline" onClick={close}>
                    Done
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <p className="eyebrow text-rose">Book an appointment</p>
                <h2 id={`${id}-title`} className="mt-3 pr-10 font-display text-4xl leading-tight text-plum">
                  Request your visit
                </h2>
                <p id={`${id}-desc`} className="mt-3 text-sm leading-relaxed text-muted">
                  Fill in a few details and we’ll prepare a WhatsApp message for you. Your booking is confirmed once the parlour replies.
                </p>

                <form onSubmit={onSubmit} className="mt-8 space-y-7">
                  <div>
                    <label htmlFor={`${id}-name`} className={label}>
                      Your name
                    </label>
                    <input
                      ref={firstFieldRef}
                      id={`${id}-name`}
                      name="name"
                      required
                      autoComplete="name"
                      maxLength={60}
                      value={form.name}
                      onChange={update('name')}
                      placeholder="e.g. Priya Sharma"
                      className={field}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${id}-service`} className={label}>
                      Service
                    </label>
                    <select id={`${id}-service`} name="service" required value={form.service} onChange={update('service')} className={field}>
                      <option value="" disabled>
                        Choose a service
                      </option>
                      {serviceCategories.map((c) => (
                        <optgroup key={c.id} label={c.title}>
                          {c.services.map((s) => (
                            <option key={s.name} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value={NOT_SURE}>{NOT_SURE}</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label htmlFor={`${id}-date`} className={label}>
                        Preferred date
                      </label>
                      <input id={`${id}-date`} name="date" type="date" required min={todayISO()} value={form.date} onChange={update('date')} className={field} />
                    </div>
                    <div>
                      <label htmlFor={`${id}-time`} className={label}>
                        Preferred time
                      </label>
                      <input
                        id={`${id}-time`}
                        name="time"
                        type="time"
                        required
                        step={900}
                        value={form.time}
                        onChange={update('time')}
                        aria-describedby={`${id}-time-hint`}
                        className={field}
                      />
                    </div>
                  </div>
                  <p id={`${id}-time-hint`} className="-mt-4 text-xs text-muted">
                    We close at 8 PM{site.hours[5].opens ? '; on Saturdays we open at 11 AM' : ''}.
                  </p>

                  <div>
                    <label htmlFor={`${id}-note`} className={label}>
                      Anything else? <span className="normal-case tracking-normal">(optional)</span>
                    </label>
                    <textarea
                      id={`${id}-note`}
                      name="note"
                      rows={2}
                      maxLength={300}
                      value={form.note}
                      onChange={update('note')}
                      placeholder="Occasion, hair length, number of people…"
                      className={`${field} resize-none`}
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    Continue on WhatsApp
                  </Button>
                  <p className="text-center text-xs text-muted">
                    Just have a question?{' '}
                    <a href={whatsappLink(enquiryMessage)} target="_blank" rel="noopener noreferrer" className="font-semibold text-plum underline underline-offset-4">
                      Chat with us
                    </a>
                  </p>
                </form>
              </>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
