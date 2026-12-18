import { SkylarkMark } from './icons'

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const color = tone === 'dark' ? 'text-plum' : 'text-ivory'
  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <SkylarkMark className="h-4 w-8 text-rose-light" />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="font-display text-[1.6rem] font-semibold tracking-[0.02em]">Skylark</span>
        <span className="mt-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.32em] opacity-70">Beauty Parlour</span>
      </span>
    </span>
  )
}
