import { site } from '../config/site'

/** Builds a wa.me link. With no number configured, WhatsApp lets the user choose the chat. */
export function whatsappLink(message: string): string {
  const number = site.whatsappNumber.replace(/\D/g, '')
  const base = number ? `https://wa.me/${number}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(message)}`
}

export type BookingDetails = {
  name: string
  service: string
  date: string // yyyy-mm-dd
  time: string // HH:MM
  note?: string
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${hour} ${suffix}` : `${hour}:${String(m).padStart(2, '0')} ${suffix}`
}

export function bookingMessage(b: BookingDetails): string {
  const lines = [
    `Hello ${site.name}, I would like to book an appointment.`,
    '',
    `Name: ${b.name.trim()}`,
    `Service: ${b.service}`,
    `Preferred date: ${formatDate(b.date)}`,
    `Preferred time: ${formatTime(b.time)}`,
  ]
  if (b.note?.trim()) lines.push(`Note: ${b.note.trim()}`)
  lines.push('', 'Please let me know if this slot is available. Thank you!')
  return lines.join('\n')
}

export const enquiryMessage = `Hello ${site.name}, I have a question about your services.`
