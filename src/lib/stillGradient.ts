import type { Glow, GlowField } from '../data/glows.ts'
import { glowFalloff } from './glowFalloff.ts'

const reach = 3
const steps = [0, 0.5, 1, 1.5, 2, 2.5, reach]

const percentOf = (total: number, value: number) => `${((value / total) * 100).toFixed(1)}%`

const alphaHex = (alpha: number) =>
    Math.round(alpha * 255)
        .toString(16)
        .padStart(2, '0')

function radialGradient(glow: Glow, artboard: GlowField['artboard']) {
    const { x, y, spreadX, spreadY, opacity } = glowFalloff(glow)
    const size = `${percentOf(artboard.width, spreadX * reach)} ${percentOf(artboard.height, spreadY * reach)}`
    const center = `${percentOf(artboard.width, x)} ${percentOf(artboard.height, y)}`
    const stops = steps.map((step) => {
        const alpha = step === reach ? 0 : opacity * Math.exp(-0.5 * step ** 2)
        return `${glow.color}${alphaHex(alpha)} ${percentOf(reach, step)}`
    })
    return `radial-gradient(${size} at ${center}, ${stops.join(', ')})`
}

export const stillGradient = ({ artboard, ground, glows }: GlowField) =>
    [...glows.toReversed().map((glow) => radialGradient(glow, artboard)), ground].join(', ')
