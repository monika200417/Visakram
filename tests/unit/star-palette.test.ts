import { describe, expect, it } from 'vitest'
import { ON_DARK, ON_LIGHT, starPaletteFor } from '../../src/components/cursor/starPalette'

function el(html: string): HTMLElement {
  const host = document.createElement('div')
  host.innerHTML = html
  document.body.append(host)
  return host.firstElementChild as HTMLElement
}

describe('cursor star palette', () => {
  it('is navy only over the light ground', () => {
    expect(starPaletteFor(null)).toBe(ON_LIGHT)
    expect(starPaletteFor(el('<p style="background-color: rgb(243, 247, 248)">text</p>'))).toBe(
      ON_LIGHT,
    )
    // an element with no background of its own takes the ground behind it
    const inner = el('<section style="background-color: #f3f7f8"><p>text</p></section>')
    expect(starPaletteFor(inner.querySelector('p'))).toBe(ON_LIGHT)
    for (const color of ON_LIGHT.colors) expect(color).toBe('#1B2351')
  })

  it('is pale over a dark ground, photographs, video and canvas', () => {
    expect(starPaletteFor(el('<div style="background-color: rgb(27, 35, 81)">x</div>'))).toBe(
      ON_DARK,
    )
    expect(starPaletteFor(el('<img alt="" src="/x.jpg" />'))).toBe(ON_DARK)
    expect(starPaletteFor(el('<video></video>'))).toBe(ON_DARK)
    expect(starPaletteFor(el('<canvas></canvas>'))).toBe(ON_DARK)
    // a photograph inside a cream section is still a photograph
    const card = el(
      '<section style="background-color: #f3f7f8"><img alt="" src="/x.jpg" /></section>',
    )
    expect(starPaletteFor(card.querySelector('img'))).toBe(ON_DARK)
  })

  it('lets a section pin its own stars, as the hero does', () => {
    const hero = el(
      '<section data-stars="on-dark" style="background-color: #dee9ed"><p>x</p></section>',
    )
    expect(starPaletteFor(hero.querySelector('p'))).toBe(ON_DARK)
    const pinnedOrange = el(
      '<section data-stars="on-light" style="background-color: #111"><p>x</p></section>',
    )
    expect(starPaletteFor(pinnedOrange.querySelector('p'))).toBe(ON_LIGHT)
  })

  it('makes navy stars more solid than pale ones, so they read on the light ground', () => {
    expect(ON_LIGHT.opacity).toBeGreaterThan(ON_DARK.opacity)
  })
})
