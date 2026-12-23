const playsAfter = 10
const settledFrames = 6

// The runway disappears once the arch is open, so the scroll moves with it and nothing shifts on screen.
function openRoom(stage: HTMLElement) {
    if (!stage.dataset.arch) return

    const topBefore = stage.getBoundingClientRect().top
    delete stage.dataset.arch
    const shift = stage.getBoundingClientRect().top - topBefore
    if (shift) scrollBy({ top: shift, behavior: 'instant' })
}

const scrollToTopOf = (element: Element) =>
    scrollBy({ top: element.getBoundingClientRect().top, behavior: 'instant' })

const nextFrame = () => new Promise(requestAnimationFrame)

// Safari's momentum scrolls on for a while, which is invisible only as long as the stage is pinned.
async function settleAtArch(stage: HTMLElement) {
    const entrance = stage.parentElement!
    let stillFrames = 0

    while (stage.dataset.arch && stillFrames < settledFrames) {
        const isThere = Math.abs(entrance.getBoundingClientRect().top) < 1
        stillFrames = isThere ? stillFrames + 1 : 0
        if (!isThere) scrollToTopOf(entrance)
        await nextFrame()
    }
}

// The page jumps to the section at once, and CSS keeps the hero in view until the arch has closed over it.
async function playArch(stage: HTMLElement) {
    stage.dataset.arch = 'opening'
    scrollToTopOf(stage)
    const animations = stage.getAnimations({ subtree: true })
    await Promise.allSettled(animations.map((animation) => animation.finished))
    await settleAtArch(stage)
    openRoom(stage)
}

const isOn = (selector: string, { target }: Event) =>
    target instanceof Element && !!target.closest(selector)

// The first swipe, wheel turn or click on the logo plays the arch instead of scrolling, so no momentum is left when it ends.
function playInsteadOfScrolling(stage: HTMLElement, signal: AbortSignal) {
    let touchStart = 0

    const hold = (event: Event, movesDown: boolean) => {
        const isClosed = stage.dataset.arch === 'closed'
        const plays = isClosed && movesDown && isOn('#hero', event)
        if (!event.cancelable || !(plays || stage.dataset.arch === 'opening')) return

        event.preventDefault()
        if (plays) void playArch(stage)
    }

    addEventListener(
        'touchstart',
        ({ touches }) => {
            touchStart = touches[0].clientY
        },
        { passive: true, signal },
    )
    addEventListener(
        'touchmove',
        (event) => hold(event, event.touches.length === 1 && event.touches[0].clientY < touchStart),
        { passive: false, signal },
    )
    addEventListener(
        'click',
        (event) => {
            const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey
            if (isOn('[data-plays-arch]', event)) hold(event, !opensElsewhere)
        },
        { signal },
    )
    addEventListener('wheel', (event) => hold(event, event.deltaY > 0 && !event.ctrlKey), {
        passive: false,
        signal,
    })
}

const isPinned = (stage: HTMLElement) => stage.getBoundingClientRect().top < 1

export function openArchOnArrival(stage: HTMLElement | null) {
    if (!stage) return

    const listeners = new AbortController()
    const { signal } = listeners

    const update = () => {
        if (!stage.dataset.arch) return listeners.abort()
        if (stage.getBoundingClientRect().bottom <= 0) openRoom(stage)
        else if (stage.dataset.arch === 'closed' && scrollY > playsAfter) void playArch(stage)
    }

    // By the next frame the browser has restored the scroll position or gone to the linked section.
    const firstFrame = requestAnimationFrame(() => {
        if (isPinned(stage) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        stage.dataset.arch = 'closed'
        addEventListener('scroll', update, { passive: true, signal })
        playInsteadOfScrolling(stage, signal)
    })

    return () => {
        cancelAnimationFrame(firstFrame)
        listeners.abort()
    }
}

export function skipArchOnTheWayTo(hash: string) {
    const stage = document.querySelector<HTMLElement>('.arch-stage')
    const target = document.getElementById(hash.slice(1))
    if (!stage || !target) return

    const endsAtOrPastArch =
        target.getBoundingClientRect().bottom >= stage.getBoundingClientRect().bottom
    if (endsAtOrPastArch) openRoom(stage)
}
