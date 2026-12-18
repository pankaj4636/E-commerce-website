import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  id?: string
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', tone = 'dark', id }: Props) {
  const centered = align === 'center'
  return (
    <Reveal className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${tone === 'dark' ? 'text-rose' : 'text-rose-light'}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-3 text-3xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-[2.6rem] ${tone === 'dark' ? 'text-plum' : 'text-ivory'}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed text-pretty ${tone === 'dark' ? 'text-muted' : 'text-ivory/70'}`}>{intro}</p>
      )}
    </Reveal>
  )
}
