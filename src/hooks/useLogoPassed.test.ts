import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { useLogoPassed } from './useLogoPassed.ts'

let showLogo: (intersectionRatio: number) => void

beforeEach(() => {
    document.body.innerHTML = '<h1 id="logo"></h1>'
    vi.stubGlobal(
        'IntersectionObserver',
        class {
            constructor(callback: (entries: object[]) => void) {
                showLogo = (intersectionRatio) => act(() => callback([{ intersectionRatio }]))
            }
            observe() {}
            disconnect() {}
        },
    )
})

afterEach(() => {
    vi.unstubAllGlobals()
    document.body.replaceChildren()
})

it('tells when the logo has slid under the header and when it is back', () => {
    const header = { current: document.createElement('header') }
    const { result } = renderHook(() => useLogoPassed(header))

    showLogo(1)
    expect(result.current).toBe(false)
    showLogo(0.5)
    expect(result.current).toBe(true)
    showLogo(1)
    expect(result.current).toBe(false)
})
