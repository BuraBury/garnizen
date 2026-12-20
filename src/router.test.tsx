import { RouterProvider } from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { getRouter } from './router.tsx'

async function renderAt(path: string) {
    history.replaceState(null, '', path)
    const router = getRouter()
    await router.load()
    render(<RouterProvider router={router} />, { container: document })
}

afterEach(() => {
    vi.restoreAllMocks()
})

it('leaves the scroll position to the browser when a page loads', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockReturnValue()
    await renderAt('/')

    expect(scrollTo).not.toHaveBeenCalled()
    expect(history.scrollRestoration).not.toBe('manual')
})

it('leaves the scroll position to the browser when the back button restores a page', async () => {
    await renderAt('/')
    dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))

    expect(history.scrollRestoration).toBe('auto')
})

it('opens the home page with the logo, the booking link, the treatments and the price list', async () => {
    await renderAt('/')

    expect(screen.getByRole('heading', { name: 'Garnizen — Justyna Połoczańska' })).toBeVisible()
    expect(screen.getAllByRole('link', { name: 'Zarezerwuj rytuał' })[0]).toBeVisible()
    expect(screen.getByRole('region', { name: 'Zabiegi' })).toHaveAttribute('id', 'zabiegi')
    expect(screen.getByRole('region', { name: 'Cennik' })).toHaveAttribute('id', 'cennik')
})

it('leads from an unknown address back to the home page', async () => {
    await renderAt('/nie-istnieje')

    expect(screen.getByRole('heading', { name: 'Nie ma takiej strony' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Strona główna' })).toHaveAttribute('href', '/')
})
