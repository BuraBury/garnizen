const collapseDuration = 600

// Browsers don't hold the page still while a long row above the opened one collapses.
export function keepTitleInView(row: HTMLDetailsElement) {
    const headerHeight = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
    const start = performance.now()

    const follow = () => {
        const hidden = row.getBoundingClientRect().top - headerHeight
        if (hidden < 0) window.scrollBy({ top: hidden, behavior: 'instant' })
        if (row.open && performance.now() - start < collapseDuration) requestAnimationFrame(follow)
    }

    follow()
}
