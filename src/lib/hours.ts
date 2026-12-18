import { site } from '../config/site'
import { formatTime } from './whatsapp'

type Hours = (typeof site.hours)[number]

export function formatHours(h: Hours): string {
  if (h.closed) return 'Closed'
  if (!h.opens) return h.closes ? `Until ${formatTime(h.closes)}` : 'Please confirm'
  return `${formatTime(h.opens)} – ${h.closes ? formatTime(h.closes) : 'TBC'}`
}

/** Index into site.hours for today (site.hours starts on Monday). */
export function todayIndex(now = new Date()): number {
  return (now.getDay() + 6) % 7
}

export type HoursGroup = { label: string; hours: string; includesToday: boolean }

/** Merges consecutive days with identical hours, e.g. "Monday – Friday". */
export function groupedHours(today = todayIndex()): HoursGroup[] {
  const groups: { start: number; end: number; hours: string }[] = []
  site.hours.forEach((h, i) => {
    const text = formatHours(h)
    const last = groups[groups.length - 1]
    if (last && last.hours === text) last.end = i
    else groups.push({ start: i, end: i, hours: text })
  })
  return groups.map((g) => ({
    label: g.start === g.end ? site.hours[g.start].day : `${site.hours[g.start].day} – ${site.hours[g.end].day}`,
    hours: g.hours,
    includesToday: today >= g.start && today <= g.end,
  }))
}
