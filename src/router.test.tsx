import { screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { renderAt } from './test/renderAt.tsx'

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

it('opens the home page with the logo, the booking link and the price list', async () => {
    await renderAt('/')

    expect(screen.getByRole('heading', { name: 'Garnizen — Justyna Połoczańska' })).toBeVisible()
    expect(screen.getAllByRole('link', { name: 'Zarezerwuj rytuał' })[0]).toBeVisible()
    expect(screen.getByRole('region', { name: 'Cennik' })).toHaveAttribute('id', 'cennik')
})

it('lists the treatments with their prices', async () => {
    await renderAt('/')

    const peelings = screen.getByRole('region', { name: 'Terapie złuszczające' })
    const rows = within(peelings)
        .getAllByRole('term')
        .map((name) => name.parentElement!.textContent)

    expect(screen.getByRole('heading', { name: 'Cennik' })).toBeVisible()
    expect(rows).toEqual(['Retinol450–600 zł', 'TCA450–800 zł', 'Peelingi chemiczne450–900 zł'])
})

it('leads from an unknown address back to the home page', async () => {
    await renderAt('/nie-istnieje')

    expect(screen.getByRole('heading', { name: 'Nie ma takiej strony' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Strona główna' })).toHaveAttribute('href', '/')
})
