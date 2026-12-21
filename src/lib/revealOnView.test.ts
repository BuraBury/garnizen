import { afterEach, expect, it, vi } from 'vitest'
import { revealOnView } from './revealOnView.ts'

let report: (entries: Partial<IntersectionObserverEntry>[]) => void
const disconnect = vi.fn()

vi.stubGlobal(
    'IntersectionObserver',
    class {
        constructor(callback: typeof report) {
            report = callback
        }
        observe() {}
        disconnect = disconnect
    },
)

afterEach(() => {
    disconnect.mockClear()
})

it('waits until the element comes into view', () => {
    const heading = document.createElement('h2')
    revealOnView(heading)
    report([{ isIntersecting: false }])

    expect(heading).not.toHaveAttribute('data-revealed')
})

it('reveals the element once, the first time it comes into view', () => {
    const heading = document.createElement('h2')
    revealOnView(heading)
    report([{ isIntersecting: true }])

    expect(heading).toHaveAttribute('data-revealed')
    expect(disconnect).toHaveBeenCalled()
})
