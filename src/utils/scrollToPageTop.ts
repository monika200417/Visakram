import type { MouseEvent } from 'react'

/**
 * Click handler for the logo's link to the home page. A link to "/" changes the route but never
 * the scroll position, so on the home page itself a click did nothing, and from any other page the
 * visitor landed part-way down. This puts the page at its very top, at once (`instant`, so the
 * global smooth-scroll rule does not replay the homepage's scroll film in reverse). Clicks meant to
 * open the link elsewhere (new tab, new window, download) are left to the browser.
 */
export function scrollToPageTop(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
}
