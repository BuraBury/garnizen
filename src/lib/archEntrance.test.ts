import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { openArchOnArrival, skipArchOnTheWayTo } from './archEntrance.ts'

const screenHeight = 800

let stage: HTMLElement
let stopWatching: (() => void) | undefined

function place(element: Element, top: number, bottom: number) {
    element.getBoundingClientRect = () => ({ top, bottom }) as DOMRect
}

function scrollStageTo(top: number) {
    place(stage, top, top + screenHeight)
    dispatchEvent(new Event('scroll'))
}

function loadPageWithStageAt(top: number) {
    place(stage, top, top + screenHeight)
    stopWatching = openArchOnArrival(stage)
    vi.advanceTimersToNextFrame()
}

beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('innerHeight', screenHeight)
    vi.stubGlobal('scrollBy', vi.fn())

    document.body.innerHTML =
        '<div id="top"></div><div class="arch-stage"></div><p id="cennik"></p>'
    stage = document.querySelector('.arch-stage')!
    stage.getAnimations = () => []
    place(document.getElementById('top')!, 0, 100)
    place(document.getElementById('cennik')!, 4900, 5000)
})

afterEach(() => {
    stopWatching?.()
    vi.unstubAllGlobals()
    vi.useRealTimers()
})

it('stays closed until the section fills the screen', () => {
    loadPageWithStageAt(800)
    scrollStageTo(60)
    expect(stage.dataset.arch).toBe('closed')
})

it('opens once the section fills the screen, and is done when its animations are', async () => {
    let finish = () => {}
    const finished = new Promise<void>((resolve) => (finish = resolve))
    stage.getAnimations = () => [{ finished } as unknown as Animation]
    loadPageWithStageAt(800)
    scrollStageTo(0)
    await vi.advanceTimersByTimeAsync(0)
    expect(stage.dataset.arch).toBe('opening')

    finish()
    await vi.advanceTimersByTimeAsync(0)
    expect(stage.dataset.arch).toBeUndefined()
})

it('is done when an animation is cancelled', async () => {
    stage.getAnimations = () => [{ finished: Promise.reject(new Error()) } as unknown as Animation]
    loadPageWithStageAt(800)
    scrollStageTo(0)
    await vi.advanceTimersByTimeAsync(0)
    expect(stage.dataset.arch).toBeUndefined()
})

it('stops opening when the page scrolls past it', () => {
    loadPageWithStageAt(800)
    scrollStageTo(0)
    scrollStageTo(-3000)
    expect(stage.dataset.arch).toBeUndefined()
})

it('keeps the picture still when the runway disappears', () => {
    loadPageWithStageAt(800)
    stage.getBoundingClientRect = () =>
        ({ top: stage.dataset.arch ? 0 : -300, bottom: 800 }) as DOMRect
    skipArchOnTheWayTo('#cennik')
    expect(scrollBy).toHaveBeenCalledWith({ top: -300, behavior: 'instant' })
})

it('never closes when the page loads at the section or below it', () => {
    loadPageWithStageAt(0)
    scrollStageTo(60)
    expect(stage.dataset.arch).toBeUndefined()
})

it('is open for a link that leads past it, and never plays afterwards', () => {
    loadPageWithStageAt(800)
    skipArchOnTheWayTo('#cennik')
    scrollStageTo(0)
    expect(stage.dataset.arch).toBeUndefined()
})

it('keeps waiting when a link leads somewhere above it', () => {
    loadPageWithStageAt(800)
    skipArchOnTheWayTo('#top')
    expect(stage.dataset.arch).toBe('closed')
})
