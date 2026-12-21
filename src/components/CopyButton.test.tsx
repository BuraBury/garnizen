import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import CopyButton from './CopyButton.tsx'

it('copies the text and confirms it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })
    render(<CopyButton text="45114020" label="Kopiuj" doneLabel="Skopiowano" />)

    fireEvent.click(screen.getByRole('button', { name: 'Kopiuj' }))

    expect(writeText).toHaveBeenCalledWith('45114020')
    expect(await screen.findByRole('button', { name: 'Skopiowano' })).toBeDefined()
})
