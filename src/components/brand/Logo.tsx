import { Link } from 'react-router-dom'
import { scrollToPageTop } from '../../utils/scrollToPageTop'
import styles from './Logo.module.css'

const LOGO_SRC = {
  dark: '/assets/brand/visakram-horizontal-navy.png',
  light: '/assets/brand/visakram-horizontal-white.png',
} as const

type LogoProps = {
  /** 'dark' = dark mark for light backgrounds. 'light' = white mark for dark backgrounds. */
  variant?: 'dark' | 'light'
  className?: string
}

/**
 * The Visakram Builders logo, cut from the artwork in the brand guide. The guide allows no
 * redrawing, recolouring outside its colourways, effects or distortion.
 */
export function Logo({ variant = 'dark', className }: LogoProps) {
  return (
    <Link
      to="/"
      className={[styles.logo, className].filter(Boolean).join(' ')}
      aria-label="Visakram Builders — home"
      onClick={scrollToPageTop}
    >
      <img src={LOGO_SRC[variant]} alt="Visakram Builders" width={917} height={220} />
    </Link>
  )
}
