import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'light' | 'ghost-light'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold tracking-wide transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

const variants: Record<Variant, string> = {
  primary: 'bg-plum text-ivory hover:bg-rose',
  outline: 'border border-plum/25 text-plum hover:border-plum hover:bg-plum hover:text-ivory',
  light: 'bg-ivory text-plum hover:bg-blush',
  'ghost-light': 'border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-plum',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

export function LinkButton({
  variant = 'primary',
  className = '',
  children,
  external,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; external?: boolean; children: ReactNode }) {
  return (
    <a
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}
