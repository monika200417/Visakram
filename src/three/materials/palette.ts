/**
 * Numeric (hex) mirrors of the relevant design tokens in
 * src/styles/tokens.css, for Three.js material colors — the renderer
 * cannot read CSS custom properties directly. Keep in sync with
 * tokens.css by hand, same approach as src/animations/motion-tokens.ts.
 */
export const threePalette = {
  ink: 0x111633,
  charcoal: 0x1e2650,
  paper: 0xf3f7f8,
  stone: 0xcfdae0,
  terracotta: 0x3a549e,
  terracottaDark: 0x1e3563,
} as const
