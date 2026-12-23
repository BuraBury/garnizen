// The runway disappears once the arch is open, so the scroll moves with it and nothing shifts on screen.
function openRoom(stage: HTMLElement) {
    if (!stage.dataset.arch) return

    const topBefore = stage.getBoundingClientRect().top
    delete stage.dataset.arch
    const shift = stage.getBoundingClientRect().top - topBefore
    if (shift) scrollBy({ top: shift, behavior: 'instant' })
}

async function playArch(stage: HTMLElement) {
    stage.dataset.arch = 'opening'
    const animations = stage.getAnimations({ subtree: true })
    await Promise.allSettled(animations.map((animation) => animation.finished))
    openRoom(stage)
}

const isPinned = (stage: HTMLElement) => stage.getBoundingClientRect().top < 1

export function openArchOnArrival(stage: HTMLElement | null) {
    if (!stage) return

    const update = () => {
        if (!isPinned(stage)) return

        const isPassed = stage.getBoundingClientRect().bottom <= 0
        if (isPassed) openRoom(stage)
        else if (stage.dataset.arch === 'closed') void playArch(stage)
    }

    // By the next frame the browser has restored the scroll position or gone to the linked section.
    const firstFrame = requestAnimationFrame(() => {
        if (isPinned(stage)) return
        stage.dataset.arch = 'closed'
        addEventListener('scroll', update, { passive: true })
    })

    return () => {
        cancelAnimationFrame(firstFrame)
        removeEventListener('scroll', update)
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
