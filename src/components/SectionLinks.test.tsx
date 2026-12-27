import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import CenteredTarget from './CenteredTarget.tsx'
import SectionLinks from './SectionLinks.tsx'

const screenMiddle = innerHeight / 2

function placeSections(tops: Record<string, number>) {
    for (const [id, top] of Object.entries(tops)) {
        const section = document.createElement('section')
        section.id = id
        section.getBoundingClientRect = () => ({ top }) as DOMRect
        document.body.append(section)
    }
}

const currentLinks = () =>
    screen.queryAllByRole('link').filter((link) => link.getAttribute('aria-current'))

afterEach(() => {
    document.body.replaceChildren()
    history.replaceState(null, '', '/')
})

it('marks no link before the first section reaches the middle of the screen', () => {
    placeSections({ 'o-gabinecie': screenMiddle + 1, zabiegi: 2000 })
    render(<SectionLinks className="" />)

    expect(currentLinks()).toEqual([])
})

it('marks the last section that has reached the middle of the screen', () => {
    placeSections({
        'o-gabinecie': -2000,
        'o-mnie': -1500,
        wspolpraca: -800,
        zabiegi: screenMiddle - 1,
        porozmawiajmy: 900,
    })
    render(<SectionLinks className="" />)

    expect(currentLinks()).toEqual([screen.getByRole('link', { name: 'Zabiegi' })])
})

it('waits for a centred card itself, not for the taller target inside it', () => {
    render(
        <div data-testid="card">
            <CenteredTarget id="wspolpraca" />
        </div>,
    )
    const card = screen.getByTestId('card')
    card.getBoundingClientRect = () => ({ top: screenMiddle + 1 }) as DOMRect
    card.firstElementChild!.getBoundingClientRect = () => ({ top: 0 }) as DOMRect
    render(<SectionLinks className="" />)

    expect(currentLinks()).toEqual([])
})

it('follows the scroll to the next section', () => {
    placeSections({ zabiegi: 100, porozmawiajmy: 900 })
    render(<SectionLinks className="" />)
    document.getElementById('porozmawiajmy')!.getBoundingClientRect = () => ({ top: 0 }) as DOMRect
    fireEvent.scroll(window)

    expect(currentLinks()).toEqual([screen.getByRole('link', { name: 'Kontakt' })])
})

it('marks nothing on a page whose sections the links do not point to', () => {
    history.replaceState(null, '', '/hirudoterapia')
    placeSections({ porozmawiajmy: 0 })
    render(<SectionLinks className="" />)

    expect(currentLinks()).toEqual([])
})

it.each([
    ['Cennik', '/cennik'],
    ['Voucher', '/voucher'],
])('marks the %s link on its own page', (name, path) => {
    history.replaceState(null, '', path)
    render(<SectionLinks className="" />)

    const link = screen.getByRole('link', { name })
    expect(currentLinks()).toEqual([link])
    expect(link).toHaveAttribute('aria-current', 'page')
})
