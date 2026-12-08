/**
 * The two looks of the cursor's stars. Over the light pages they are navy, solid enough to read.
 * Over photographs, video and dark grounds they are periwinkle and white with a pale core.
 */
export type StarPalette = {
  colors: readonly string[]
  /** how solid a star is at its fullest; 1 would be fully opaque */
  opacity: number
  core: string
  edge: string
  halo: string
}

export const ON_DARK: StarPalette = {
  colors: ['#DEE9ED', '#9AAAD9', '#FFFFFF', '#C3CEEB', '#9AAAD9'],
  opacity: 0.42,
  core: 'rgba(255, 255, 255, 0.85)',
  edge: 'rgba(235, 240, 255, 0.7)',
  halo: 'rgba(14, 18, 48, 0.3)',
}

export const ON_LIGHT: StarPalette = {
  colors: ['#1B2351', '#1B2351', '#1B2351', '#1B2351', '#1B2351'],
  opacity: 0.72,
  core: 'rgba(222, 233, 237, 0.9)',
  edge: 'rgba(195, 206, 235, 0.55)',
  halo: 'rgba(27, 35, 81, 0.2)',
}

/** Relative luminance (0–1) of an `rgb()/rgba()` string, or null when it is (nearly) transparent. */
function groundLuminance(color: string): number | null {
  const m = color.match(/rgba?\(([^)]+)\)/)
  if (!m) return null
  const parts = (m[1] ?? '')
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number)
  const [r = 0, g = 0, b = 0, a = 1] = parts
  if (a < 0.5) return null
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

/**
 * Which stars to drop over `target`. The nearest ancestor can pin it with data-stars="on-dark" | "on-light"
 * (the hero does); a photograph, video or canvas is on-dark; otherwise the first opaque background found
 * walking up decides — dark or light. The page itself is light, so no opaque ancestor
 * means on-light.
 */
export function starPaletteFor(target: Element | null): StarPalette {
  for (let el: Element | null = target; el; el = el.parentElement) {
    const pinned = el.getAttribute('data-stars')
    if (pinned) return pinned === 'on-dark' ? ON_DARK : ON_LIGHT
    if (
      el instanceof HTMLImageElement ||
      el instanceof HTMLVideoElement ||
      el instanceof HTMLCanvasElement
    ) {
      return ON_DARK
    }
    const lum = groundLuminance(getComputedStyle(el).backgroundColor)
    if (lum !== null) return lum < 0.45 ? ON_DARK : ON_LIGHT
  }
  return ON_LIGHT
}
