import grain from '../assets/grain.svg'
import { artboard, glows } from '../data/glows.ts'

const percentOf = (total: number, value: number) => `${(value / total) * 100}%`

export default function GrainGradient() {
    return (
        <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden bg-bordeaux">
            {glows.map(({ color, drift, left, top, width, height, blur, opacity }) => (
                <div
                    key={`${left} ${top}`}
                    className={`absolute rounded-[50%] will-change-transform ${color} ${drift}`}
                    style={{
                        left: percentOf(artboard.width, left),
                        top: percentOf(artboard.height, top),
                        width: percentOf(artboard.width, width),
                        height: percentOf(artboard.height, height),
                        filter: `blur(${blur}px)`,
                        opacity,
                    }}
                />
            ))}
            <div
                className="absolute inset-0 opacity-55 mix-blend-overlay"
                style={{ backgroundImage: `url("${grain}")` }}
            />
        </div>
    )
}
