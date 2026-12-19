import type { Glow } from '../data/glows.ts'

// A blurred ellipse is close to a Gaussian with the same centre brightness and the same total light.
export function glowFalloff({ left, top, width, height, blur, opacity }: Glow) {
    const radiusX = width / 2
    const radiusY = height / 2
    const brightness = 1 - Math.exp((-radiusX * radiusY) / (2 * blur ** 2))
    const spreadX = Math.hypot(radiusX / 2, blur)
    const spreadY = Math.hypot(radiusY / 2, blur)
    const correction = Math.sqrt((radiusX * radiusY) / (2 * brightness * spreadX * spreadY))

    return {
        x: left + radiusX,
        y: top + radiusY,
        spreadX: spreadX * correction,
        spreadY: spreadY * correction,
        opacity: opacity * brightness,
    }
}
