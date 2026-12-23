import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useGlideToSections } from './useGlideToSections.ts'

function Page() {
    useGlideToSections()

    return (
        <>
            <a href="#o-gabinecie" data-plays-arch>
                Logo
            </a>
            <a href="#o-gabinecie">O Garnizen</a>
            <section id="o-gabinecie">
                <div className="arch-stage" data-arch="closed" data-testid="stage" />
            </section>
        </>
    )
}

it('leaves the arch closed for the logo, so it plays on arrival', () => {
    render(<Page />)
    fireEvent.click(screen.getByText('Logo'))
    expect(screen.getByTestId('stage').dataset.arch).toBe('closed')
})

it('opens the room first for a menu link to the same section', () => {
    render(<Page />)
    fireEvent.click(screen.getByText('O Garnizen'))
    expect(screen.getByTestId('stage').dataset.arch).toBeUndefined()
})
