import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { openArchOnArrival, skipArchOnTheWayTo } from './archEntrance.ts'

const screenHeight = 800
const timeToSettle = 200

let stage: HTMLElement
let stopWatching: (() => void) | undefined

function place(element: Element, top: number, bottom: number) {
    element.getBoundingClientRect = () => ({ top, bottom }) as DOMRect
}

function scrollStageTo(top: number) {
    place(stage, top, top + screenHeight)
    vi.stubGlobal('scrollY', screenHeight - top)
    dispatchEvent(new Event('scroll'))
}

function loadPageWithStageAt(top: number) {
    place(stage, top, top + screenHeight)
    stopWatching = openArchOnArrival(stage)
    vi.advanceTimersToNextFrame()
}

beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('scrollBy', vi.fn())
    vi.stubGlobal('matchMedia', () => ({ matches: false }))

    document.body.innerHTML =
        '<div id="top"></div><div id="hero"><a href="#cennik" data-plays-arch></a></div><div class="arch-stage"></div><p id="cennik"></p>'
    stage = document.querySelector('.arch-stage')!
    stage.getAnimations = () => []
    place(document.getElementById('top')!, 0, 100)
    place(document.getElementById('cennik')!, 4900, 5000)
})

afterEach(() => {
    Reflect.deleteProperty(document.body, 'getBoundingClientRect')
    stopWatching?.()
    vi.unstubAllGlobals()
    vi.useRealTimers()
})

it('waits until the page starts to scroll', () => {
    loadPageWithStageAt(800)
    scrollStageTo(795)
    expect(stage.dataset.arch).toBe('closed')
})

it('plays as soon as the page scrolls, and takes it to the section', () => {
    loadPageWithStageAt(800)
    scrollStageTo(760)
    expect(stage.dataset.arch).toBe('opening')
    expect(scrollBy).toHaveBeenCalledWith({ top: 760, behavior: 'instant' })
})

it('plays on the first wheel turn over the hero, instead of scrolling', () => {
    loadPageWithStageAt(800)
    const wheel = new WheelEvent('wheel', { deltaY: 10, bubbles: true, cancelable: true })
    document.getElementById('hero')!.dispatchEvent(wheel)
    expect(wheel.defaultPrevented).toBe(true)
    expect(stage.dataset.arch).toBe('opening')
})

it('plays on a click on the logo, instead of gliding there', () => {
    loadPageWithStageAt(800)
    const click = new MouseEvent('click', { bubbles: true, cancelable: true })
    document.querySelector('[data-plays-arch]')!.dispatchEvent(click)
    expect(click.defaultPrevented).toBe(true)
    expect(stage.dataset.arch).toBe('opening')
})

it('leaves scrolling up and scrolling elsewhere alone', () => {
    loadPageWithStageAt(800)
    const up = new WheelEvent('wheel', { deltaY: -10, bubbles: true, cancelable: true })
    const elsewhere = new WheelEvent('wheel', { deltaY: 10, bubbles: true, cancelable: true })
    document.getElementById('hero')!.dispatchEvent(up)
    document.getElementById('top')!.dispatchEvent(elsewhere)
    expect(up.defaultPrevented || elsewhere.defaultPrevented).toBe(false)
    expect(stage.dataset.arch).toBe('closed')
})

it('never closes for visitors who prefer reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    loadPageWithStageAt(800)
    expect(stage.dataset.arch).toBeUndefined()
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
    await vi.advanceTimersByTimeAsync(timeToSettle)
    expect(stage.dataset.arch).toBeUndefined()
})

it('stays pinned until the page has stopped scrolling', async () => {
    let entranceTop = -120
    document.body.getBoundingClientRect = () => ({ top: entranceTop }) as DOMRect
    loadPageWithStageAt(800)
    scrollStageTo(0)
    await vi.advanceTimersByTimeAsync(timeToSettle)
    expect(stage.dataset.arch).toBe('opening')

    entranceTop = 0
    await vi.advanceTimersByTimeAsync(timeToSettle)
    expect(stage.dataset.arch).toBeUndefined()
})

it('is done when an animation is cancelled', async () => {
    stage.getAnimations = () => [{ finished: Promise.reject(new Error()) } as unknown as Animation]
    loadPageWithStageAt(800)
    scrollStageTo(0)
    await vi.advanceTimersByTimeAsync(timeToSettle)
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
