import { expect, it, vi } from 'vitest'
import { keepTitleInView } from './keepTitleInView.ts'

function openRowAt(top: number) {
    document.documentElement.style.scrollPaddingTop = '76px'
    const row = document.createElement('details')
    row.open = true
    row.getBoundingClientRect = () => new DOMRect(0, top)
    return row
}

it.each([
    [
        'scrolls back to a title that slid under the header',
        -384,
        [{ top: -460, behavior: 'instant' }],
    ],
    ['leaves the page alone while the title is visible', 200, undefined],
])('%s', (_, top, expected) => {
    vi.stubGlobal('requestAnimationFrame', () => 0)
    const scrollBy = vi.spyOn(window, 'scrollBy').mockImplementation(() => {})

    keepTitleInView(openRowAt(top))

    expect(scrollBy.mock.calls[0]).toEqual(expected)
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
})
