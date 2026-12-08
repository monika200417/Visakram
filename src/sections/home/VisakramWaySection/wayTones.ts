/** Material tones for The Visakram Way's shaded solids — gradient stops per face, lit from the upper right. */

export type WayTone = 'concrete' | 'stone' | 'dark' | 'glass' | 'timber' | 'gold' | 'foam'

type Stops = readonly [string, string]
type Tone = { top: Stops; l: Stops; r: Stops; opacity?: number }

export const tones: Record<WayTone, Tone> = {
  concrete: { top: ['#aab0b5', '#7f818a'], l: ['#4d4f53', '#2f3032'], r: ['#9498a4', '#6c6f77'] },
  stone: { top: ['#c7d0d7', '#aab3ba'], l: ['#8a8e9a', '#6a6d77'], r: ['#c1cad0', '#989ca9'] },
  dark: { top: ['#38393c', '#242527'], l: ['#1a1a1c', '#101112'], r: ['#2d2f33', '#1d1e20'] },
  glass: {
    top: ['#9bb3ae', '#1e3563'],
    l: ['#1f2a28', '#151517'],
    r: ['#3a4f4c', '#a9c0bb'],
    opacity: 0.78,
  },
  timber: { top: ['#495887', '#364269'], l: ['#2e3755', '#20273e'], r: ['#546499', '#3b4874'] },
  foam: { top: ['#dce5eb', '#b2c1cc'], l: ['#787f94', '#51576a'], r: ['#dee9ed', '#98a8b4'] },
  gold: { top: ['#1b2351', '#1b2351'], l: ['#263978', '#17244e'], r: ['#1b2351', '#1b2351'] },
}

export const faceDir = {
  top: { x1: 0, y1: 0, x2: 1, y2: 1 },
  l: { x1: 0, y1: 0, x2: 0, y2: 1 },
  r: { x1: 0, y1: 0, x2: 0.4, y2: 1 },
} as const

export const toneFill = (tone: WayTone, face: 'top' | 'l' | 'r') => `url(#way-${tone}-${face})`
