import { m } from 'motion/react'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }

/** Gentle fade-up when the element first scrolls into view. */
export function Reveal({ children, delay = 0, className, as = 'div' }: Props) {
  const Component = as === 'li' ? m.li : m.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  )
}
