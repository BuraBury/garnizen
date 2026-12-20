import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, it } from 'vitest'
import Header from './Header.tsx'

beforeEach(() => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'Otwórz menu' }))
})

it('closes the burger menu after a choice', () => {
    const menu = screen.getByRole('dialog', { name: 'Menu' })
    fireEvent.click(within(menu).getByRole('link', { name: 'Cennik' }))

    expect(screen.queryByRole('dialog')).toBeNull()
})

it('closes the burger menu with its close button', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Zamknij menu' }))

    expect(screen.queryByRole('dialog')).toBeNull()
})
