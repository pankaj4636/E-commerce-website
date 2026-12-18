/**
 * Services menu. Prices are PLACEHOLDERS: `price: null` shows
 * "Price on request". To show a price, write it as text, e.g. '₹ 300'
 * or 'from ₹ 1,500'.
 *
 * Add, remove or rename services freely; the booking form's service
 * list is built from this file automatically.
 */

export type Service = {
  name: string
  description: string
  price: string | null
}

export type ServiceCategory = {
  id: string
  title: string
  intro: string
  /** Round photo for the "Browse by category" tiles (stock placeholder for now). */
  image?: string
  services: Service[]
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'hair',
    image: '/images/stock/cat-hair.webp',
    title: 'Hair',
    intro: 'Cuts, colour and care that suit your face and your routine.',
    services: [
      { name: 'Haircut & styling', description: 'A consultation, a cut that frames your face, and a finished blow-dry.', price: null },
      { name: 'Hair spa', description: 'A deep-conditioning ritual with a relaxing scalp massage.', price: null },
      { name: 'Hair colour', description: 'Global colour, root touch-up or highlights in your chosen shade.', price: null },
      { name: 'Smoothening & keratin', description: 'Calmer, shinier, more manageable hair for weeks.', price: null },
    ],
  },
  {
    id: 'skin',
    image: '/images/stock/cat-skin.webp',
    title: 'Skin',
    intro: 'Facials and clean-ups chosen for your skin type.',
    services: [
      { name: 'Clean-up', description: 'A quick refresh that cleanses, exfoliates and brightens.', price: null },
      { name: 'Facial', description: 'A complete facial with massage and a mask matched to your skin.', price: null },
      { name: 'De-tan & bleach', description: 'Evens out tan and dullness on face, neck or arms.', price: null },
    ],
  },
  {
    id: 'makeup',
    image: '/images/stock/cat-makeup.webp',
    title: 'Bridal & Makeup',
    intro: 'Looks for your wedding, the functions around it, and every celebration.',
    services: [
      { name: 'Bridal makeup', description: 'Your complete wedding-day look, planned with you in advance.', price: null },
      { name: 'Engagement & reception makeup', description: 'A polished look that lasts through the evening and the photographs.', price: null },
      { name: 'Party makeup', description: 'Soft glam or bold, for festivals, parties and family functions.', price: null },
      { name: 'Hairstyling & saree draping', description: 'Buns, braids and a neat, secure drape to finish the look.', price: null },
    ],
  },
  {
    id: 'hands-feet',
    image: '/images/stock/cat-hands.webp',
    title: 'Hands & Feet',
    intro: 'Unhurried care for the hands and feet that carry you.',
    services: [
      { name: 'Manicure', description: 'Shaping, cuticle care, massage and polish.', price: null },
      { name: 'Pedicure', description: 'A soak, scrub and massage for tired feet.', price: null },
      { name: 'Mehendi', description: 'Simple to detailed designs for festivals and weddings.', price: null },
    ],
  },
  {
    id: 'threading-waxing',
    image: '/images/stock/cat-threading.webp',
    title: 'Threading & Waxing',
    intro: 'The quick essentials, done neatly and gently.',
    services: [
      { name: 'Eyebrow threading', description: 'Clean, well-shaped brows that suit your features.', price: null },
      { name: 'Upper lip & face threading', description: 'Precise threading for a smooth finish.', price: null },
      { name: 'Waxing', description: 'Arms, legs or full body.', price: null },
    ],
  },
]

export const allServiceNames = serviceCategories.flatMap((c) => c.services.map((s) => s.name))
