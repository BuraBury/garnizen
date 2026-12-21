import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import BurgerMenu from './BurgerMenu.tsx'

it('closes after a section is picked, so the section shows', () => {
    render(<BurgerMenu />)
    fireEvent.click(screen.getByRole('button', { name: 'Otwórz menu' }))
    const menu = screen.getByRole('dialog', { name: 'Menu' })

    fireEvent.click(within(menu).getByRole('link', { name: 'Cennik' }))

    expect(screen.queryByRole('dialog')).toBeNull()
})
