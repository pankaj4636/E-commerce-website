/**
 * Testimonials.
 *
 * These are SAMPLE PLACEHOLDERS so the layout can be previewed. They are
 * shown with a visible "Sample" label. Replace them with real reviews
 * (with the customer's permission) and set `isPlaceholder: false`.
 */

export type Testimonial = {
  quote: string
  name: string
  context: string
  isPlaceholder: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote: 'A real customer review will appear here. Ask happy customers if their words can be shared on the website.',
    name: 'Customer name',
    context: 'Bridal makeup',
    isPlaceholder: true,
  },
  {
    quote: 'Short reviews read best: one or two sentences about the service, the result and how the visit felt.',
    name: 'Customer name',
    context: 'Hair spa',
    isPlaceholder: true,
  },
  {
    quote: 'Google reviews can be copied here too, once the reviewer agrees. Keep their words as they wrote them.',
    name: 'Customer name',
    context: 'Facial',
    isPlaceholder: true,
  },
]
