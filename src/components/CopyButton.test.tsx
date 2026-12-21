import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import CopyButton from './CopyButton.tsx'

afterEach(() => {
    vi.useRealTimers()
})

it('copies the text, confirms it and offers to copy again after a while', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })
    render(<CopyButton text="45114020" label="Kopiuj" doneLabel="Skopiowano" />)

    await act(() => fireEvent.click(screen.getByRole('button', { name: 'Kopiuj' })))

    expect(writeText).toHaveBeenCalledWith('45114020')
    expect(screen.getByRole('button', { name: 'Skopiowano' })).toBeInTheDocument()

    act(() => vi.advanceTimersByTime(2000))

    expect(screen.getByRole('button', { name: 'Kopiuj' })).toBeInTheDocument()
})
