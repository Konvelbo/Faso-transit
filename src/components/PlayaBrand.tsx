import { ArrowRight } from 'lucide-react'
import { scrollToTarget } from '@/lib/motion'

export function FasoTransitLogo({
  size = 'nav',
}: {
  size?: 'nav' | 'footer'
}) {
  const isFooter = size === 'footer'
  return (
    <span
      className={`p-brand-pill ${isFooter ? 'p-brand-pill--footer' : ''}`}
      aria-label="FasoTransit — Accueil"
    >
      <span className="p-brand-pill__icon" aria-hidden="true">
        <svg
          className={isFooter ? 'p-brand-star--footer' : 'p-brand-star--nav'}
          viewBox="0 0 38 38"
          fill="none"
        >
          {/* 8-ray starburst + Burkinabe 5-point star core matching Playa icon proportions */}
          <path
            d="M19 4V34M4 19H34M8.4 8.4L29.6 29.6M29.6 8.4L8.4 29.6"
            stroke="#000000"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="19" cy="19" r="5.2" fill="#66e9a9" />
          <path
            d="M19 14.3L20.35 17.55L23.85 17.8L21.15 20.05L22 23.45L19 21.6L16 23.45L16.85 20.05L14.15 17.8L17.65 17.55L19 14.3Z"
            fill="#000000"
          />
        </svg>
      </span>
      <span className="p-brand-pill__word">FasoTransit</span>
    </span>
  )
}

interface SplitActionButtonProps {
  label: string
  href?: string
  scrollTo?: string
  external?: boolean
  onClick?: () => void
  variant?: 'dark' | 'mint'
  className?: string
}

export function SplitActionButton({
  label,
  href,
  scrollTo,
  external = false,
  onClick,
  variant = 'dark',
  className = '',
}: SplitActionButtonProps) {
  const classes =
    `p-split-btn ${variant === 'mint' ? 'p-split-btn--mint' : ''} ${className}`.trim()

  const inner = (
    <>
      <span className="p-split-btn__pill">{label}</span>
      <span className="p-split-btn__circle" aria-hidden="true">
        <ArrowRight size={18} strokeWidth={1.8} />
      </span>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        onClick={onClick}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={() => {
        onClick?.()
        if (scrollTo) scrollToTarget(scrollTo)
      }}
    >
      {inner}
    </button>
  )
}

interface PlayaPillButtonProps {
  label: string
  scrollTo?: string
  href?: string
  external?: boolean
  type?: 'button' | 'submit'
  onClick?: () => void
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function PlayaPillButton({
  label,
  scrollTo,
  href,
  external = false,
  type = 'button',
  onClick,
  size = 'md',
  className = '',
}: PlayaPillButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'p-pill-btn--sm'
      : size === 'lg'
        ? 'p-pill-btn--lg'
        : 'p-pill-btn--md'
  const classes = `p-pill-btn ${sizeClass} ${className}`.trim()

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        onClick={onClick}
      >
        {label}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={() => {
        onClick?.()
        if (scrollTo) scrollToTarget(scrollTo)
      }}
    >
      {label}
    </button>
  )
}
