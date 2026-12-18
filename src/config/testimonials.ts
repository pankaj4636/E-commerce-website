/**
 * Testimonials: real Google reviews of Skylark Beauty Parlour,
 * copied as written by the reviewers (Google Maps listing).
 * Add new ones at the top. Set `isPlaceholder: true` only for sample text.
 */

export type Testimonial = {
  quote: string
  name: string
  context: string
  isPlaceholder: boolean
}

export const testimonials: Testimonial[] = [
  { quote: 'Very Good Beautiful Parlour', name: 'Nandani Beauty', context: 'Google review', isPlaceholder: false },
  { quote: 'Best service, affordable price, great results ❤️❤️💯💯', name: 'Divya Samuel', context: 'Google review', isPlaceholder: false },
  { quote: 'Very good work and behaviours', name: 'Ayush Yadav', context: 'Google review', isPlaceholder: false },
  { quote: 'Mujhe yaha ki sarvish bahut hi acha h. Good 👍😊', name: 'Soni Singh', context: 'Google review', isPlaceholder: false },
  { quote: 'Nice services', name: 'Sangeeta Kanojiya', context: 'Google review', isPlaceholder: false },
]
