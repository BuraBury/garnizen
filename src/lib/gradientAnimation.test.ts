import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { startGradientAnimation } from './gradientAnimation.ts'

const drawArrays = vi.fn()
const deleteProgram = vi.fn()
const uniform1f = vi.fn()
const getProgramParameter = vi.fn()
let resize: () => void
let showOnScreen: (...changes: boolean[]) => void
let nextFrame: (milliseconds?: number) => void

const addCanvas = () => {
    const gl = new Proxy(
        { drawArrays, deleteProgram, uniform1f, getProgramParameter },
        { get: (target, key) => Reflect.get(target, key) ?? (() => ({})) },
    )
    const canvas = document.createElement('canvas')
    canvas.getContext = (() => gl) as never
    document.body.replaceChildren(canvas)
    return canvas
}

const start = ({ reducedMotion }: { reducedMotion: boolean }) => {
    vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }))
    const canvas = addCanvas()
    startGradientAnimation(canvas, '')
    resize()
    return canvas
}

beforeEach(() => {
    getProgramParameter.mockReturnValue(true)
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        nextFrame = (milliseconds = 0) => callback(milliseconds)
        return 1
    })
    vi.stubGlobal(
        'ResizeObserver',
        class {
            constructor(callback: () => void) {
                resize = callback
            }
            observe() {}
            disconnect() {}
        },
    )
    vi.stubGlobal(
        'IntersectionObserver',
        class {
            constructor(callback: (entries: object[]) => void) {
                showOnScreen = (...changes) =>
                    callback(changes.map((isIntersecting) => ({ isIntersecting })))
            }
            observe() {}
            disconnect() {}
        },
    )
})

afterEach(() => {
    vi.unstubAllGlobals()
    vi.clearAllMocks()
    document.body.replaceChildren()
})

it('draws a single still frame with reduced motion', () => {
    start({ reducedMotion: true })
    nextFrame()
    nextFrame()

    expect(drawArrays).toHaveBeenCalledOnce()
})

it('stops drawing while off screen', () => {
    start({ reducedMotion: false })
    nextFrame()
    expect(drawArrays).toHaveBeenCalledTimes(2)

    showOnScreen(false)
    nextFrame()
    expect(drawArrays).toHaveBeenCalledTimes(2)

    showOnScreen(true)
    nextFrame()
    expect(drawArrays).toHaveBeenCalledTimes(3)
})

it('keeps drawing after it left the screen and came straight back', () => {
    start({ reducedMotion: false })
    showOnScreen(false, true)
    nextFrame()

    expect(drawArrays).toHaveBeenCalledTimes(2)
})

it('shows the still gradient while the graphics context is lost', () => {
    const canvas = start({ reducedMotion: true })
    const contextLost = new Event('webglcontextlost', { cancelable: true })
    canvas.dispatchEvent(contextLost)

    expect(contextLost.defaultPrevented).toBe(true)
    expect(canvas).not.toBeVisible()

    canvas.dispatchEvent(new Event('webglcontextrestored'))

    expect(canvas).toBeVisible()
    expect(drawArrays).toHaveBeenCalledTimes(2)
})

it('leaves a gradient that already moves alone', () => {
    const canvas = start({ reducedMotion: false })
    const getContext = vi.spyOn(canvas, 'getContext')
    startGradientAnimation(canvas, '')

    expect(getContext).not.toHaveBeenCalled()
})

it('stops once the gradient has left the page', () => {
    const canvas = start({ reducedMotion: false })
    canvas.remove()
    nextFrame()

    expect(drawArrays).toHaveBeenCalledOnce()
    expect(deleteProgram).toHaveBeenCalledOnce()
})

it('carries on where it stopped after a break', () => {
    const drawnSecond = () => uniform1f.mock.lastCall![1]
    start({ reducedMotion: false })
    nextFrame(1000)
    const beforeBreak = drawnSecond()
    nextFrame(61_000)

    expect(drawnSecond() - beforeBreak).toBeCloseTo(0.05)
})

it('makes way for the still gradient when the shader does not run', () => {
    getProgramParameter.mockReturnValue(false)
    const canvas = addCanvas()
    startGradientAnimation(canvas, '')

    expect(canvas).not.toBeVisible()
})
