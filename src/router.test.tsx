import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { renderAt } from './test/renderAt.tsx'

it('opens the home page with the logo and the booking link', async () => {
    await renderAt('/')

    expect(screen.getByRole('heading', { name: 'Garnizen — Justyna Połoczańska' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Zarezerwuj rytuał' })).toBeVisible()
})

it('leads from an unknown address back to the home page', async () => {
    await renderAt('/nie-istnieje')

    expect(screen.getByRole('heading', { name: 'Nie ma takiej strony' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Strona główna' })).toHaveAttribute('href', '/')
})
