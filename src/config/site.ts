/**
 * ─────────────────────────────────────────────────────────────
 *  SKYLARK BEAUTY PARLOUR — editable business details
 * ─────────────────────────────────────────────────────────────
 *  Everything a non-developer may need to change lives in this
 *  folder (site.ts, services.ts, gallery.ts, testimonials.ts).
 *
 *  Values marked "PLACEHOLDER" are not yet confirmed by the owner.
 *  Fill them in before the site goes live.
 */

export const site = {
  name: 'Skylark Beauty Parlour',
  shortName: 'Skylark',
  tagline: 'Beauty Parlour · Arjunganj, Lucknow',

  /**
   * WhatsApp number in international format, digits only, no "+" or spaces.
   * Example: '919876543210'
   *
   * If left empty, booking still works: WhatsApp opens with the message
   * ready and lets the customer pick a chat.
   */
  whatsappNumber: '919695515852',
  /** How the WhatsApp number is shown on the page. */
  whatsappDisplay: '+91 96955 15852',

  /** Phone number for the "Call" button, e.g. '+91 98765 43210'.
   *  PLACEHOLDER — the Call button stays hidden until this is filled. */
  phone: '',

  /** Optional Instagram profile URL. Hidden while empty. */
  instagram: '',

  address: {
    plusCode: 'QXWV+VJC',
    street: 'Arjunganj, Sarsawan',
    locality: 'Lucknow',
    region: 'Uttar Pradesh',
    postalCode: '226002',
    country: 'India',
  },

  maps: {
    /** Opens the Google Maps listing. */
    url: 'https://maps.google.com/?q=SKYLARK+BEAUTY+PARLOUR+Arjunganj+Lucknow',
    /** Directions from the visitor's current location. */
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=SKYLARK+BEAUTY+PARLOUR+Arjunganj+Lucknow',
    /** Key-less embed used in the "Visit us" section. */
    embedUrl:
      'https://www.google.com/maps?q=SKYLARK+BEAUTY+PARLOUR,+Arjunganj,+Lucknow&output=embed',
  },

  /** From the Google Business Profile listing. */
  googleReviewCount: 5,

  /**
   * Opening hours. Only the Saturday opening time and the 8 PM closing time
   * are confirmed from the Google listing. Set `opens` for the other days
   * once the owner confirms them (24h "HH:MM"); `null` shows "To be confirmed".
   * Set `closed: true` for a weekly holiday.
   */
  hours: [
    { day: 'Monday', opens: null, closes: '20:00' },
    { day: 'Tuesday', opens: null, closes: '20:00' },
    { day: 'Wednesday', opens: null, closes: '20:00' },
    { day: 'Thursday', opens: null, closes: '20:00' },
    { day: 'Friday', opens: null, closes: '20:00' },
    { day: 'Saturday', opens: '11:00', closes: '20:00' },
    { day: 'Sunday', opens: null, closes: '20:00' },
  ] as { day: string; opens: string | null; closes: string | null; closed?: boolean }[],
}

export type Site = typeof site
