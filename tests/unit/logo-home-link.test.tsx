import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Logo } from '../../src/components/brand/Logo'
import { Header } from '../../src/components/layout/Header'

const TOP = { top: 0, left: 0, behavior: 'instant' }

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

function renderAt(path: string, ui: React.ReactNode) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      {ui}
      <Routes>
        <Route path="*" element={<Where />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('the logo is a link to the top of the home page', () => {
  let scrollTo: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })

  afterEach(() => {
    scrollTo.mockRestore()
  })

  it('in the header, on the home page: stays on the home page and goes to its top', () => {
    renderAt('/', <Header />)
    fireEvent.click(screen.getByRole('link', { name: 'Visakram Builders — home' }))
    expect(screen.getByTestId('where')).toHaveTextContent('/')
    expect(scrollTo).toHaveBeenCalledWith(TOP)
  })

  it('in the header, on another page: goes to the home page, at its top', () => {
    renderAt('/about', <Header />)
    fireEvent.click(screen.getByRole('link', { name: 'Visakram Builders — home' }))
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
    expect(scrollTo).toHaveBeenCalledWith(TOP)
  })

  it('in the header: closes the phone menu, which a click on the home page would otherwise leave open', () => {
    renderAt('/', <Header />)
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('button', { name: 'Close menu' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: 'Visakram Builders — home' }))
    expect(screen.getByRole('button', { name: 'Open menu' })).toBeInTheDocument()
  })

  it('in the footer (the Logo component): goes to the home page, at its top', () => {
    renderAt('/contact', <Logo />)
    fireEvent.click(screen.getByRole('link', { name: 'Visakram Builders — home' }))
    expect(screen.getByTestId('where')).toHaveTextContent(/^\/$/)
    expect(scrollTo).toHaveBeenCalledWith(TOP)
  })

  it('leaves a click meant for a new tab to the browser', () => {
    renderAt('/about', <Header />)
    fireEvent.click(screen.getByRole('link', { name: 'Visakram Builders — home' }), {
      ctrlKey: true,
    })
    expect(scrollTo).not.toHaveBeenCalled()
  })
})
