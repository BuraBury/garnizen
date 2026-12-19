import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, it } from 'vitest'
import '../i18n'
import Header from './Header.tsx'

const sectionNames = ['Zabiegi', 'Cennik', 'Współpraca', 'Kontakt']

const linkNames = (container: HTMLElement) =>
    within(container)
        .getAllByRole('link')
        .map((link) => link.textContent)

beforeEach(() => {
    render(<Header />)
})

it('lists the sections in the navbar', () => {
    expect(linkNames(screen.getByRole('navigation'))).toEqual(sectionNames)
})

it('lists the sections in the burger menu, which closes after a choice', () => {
    expect(screen.queryByRole('dialog')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Otwórz menu' }))
    const menu = screen.getByRole('dialog', { name: 'Menu' })
    expect(linkNames(menu)).toEqual(sectionNames)

    fireEvent.click(within(menu).getByRole('link', { name: 'Cennik' }))
    expect(screen.queryByRole('dialog')).toBeNull()
})

it('closes the burger menu with its close button', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Otwórz menu' }))
    fireEvent.click(screen.getByRole('button', { name: 'Zamknij menu' }))

    expect(screen.queryByRole('dialog')).toBeNull()
})
