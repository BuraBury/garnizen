export const stickerSize = 240
const lobes = 12
const lobeDepth = 3.6

function wavyCircle(radius: number) {
    const steps = 288
    const points = Array.from({ length: steps }, (_, step) => {
        const angle = (step / steps) * 2 * Math.PI
        const reach = radius + lobeDepth * Math.cos(lobes * angle)
        const x = stickerSize / 2 + reach * Math.sin(angle)
        const y = stickerSize / 2 - reach * Math.cos(angle)
        return `${x.toFixed(1)} ${y.toFixed(1)}`
    })
    return `M${points.join('L')}Z`
}

export const stickerOutline = wavyCircle(112)
export const stickerInnerLine = wavyCircle(100)
