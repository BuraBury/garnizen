import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { playStepsOnce } from './playStepsOnce.ts'

let stage: HTMLElement
let stop: (() => void) | undefined

beforeEach(() => {
    stage = document.createElement('div')
    stage.append(document.createElement('span'))
    stop = playStepsOnce(stage)
})

afterEach(() => stop?.())

function stopScrollingWithBottomAt(bottom: number) {
    vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue({ bottom } as DOMRect)
    dispatchEvent(new Event('scrollend'))
}

test('keeps a step once its animation has ended', () => {
    const step = stage.querySelector('span')!
    expect(step).not.toHaveAttribute('data-played')

    step.dispatchEvent(new Event('animationend', { bubbles: true }))

    expect(step).toHaveAttribute('data-played')
})

test('marks the stage as passed only when scrolling stops below it', () => {
    stopScrollingWithBottomAt(1500)
    expect(stage).not.toHaveAttribute('data-passed')

    stopScrollingWithBottomAt(-10)
    expect(stage).toHaveAttribute('data-passed')
})
