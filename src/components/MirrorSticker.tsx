const size = 240
const lobes = 12
const lobeDepth = 3.6

function wavyCircle(radius: number) {
    const steps = 288
    const points = Array.from({ length: steps }, (_, step) => {
        const angle = (step / steps) * 2 * Math.PI
        const reach = radius + lobeDepth * Math.cos(lobes * angle)
        const x = size / 2 + reach * Math.sin(angle)
        const y = size / 2 - reach * Math.cos(angle)
        return `${x.toFixed(1)} ${y.toFixed(1)}`
    })
    return `M${points.join('L')}Z`
}

const outline = wavyCircle(112)
const innerLine = wavyCircle(100)

const tones = {
    light: 'text-plum [--sticker-fill:var(--color-foreground)]',
    dark: 'text-foreground [--sticker-fill:var(--color-surface)]',
}

type Props = {
    href: string
    tone?: keyof typeof tones
    className?: string
    children: string
}

export default function MirrorSticker({ href, tone = 'light', className = '', children }: Props) {
    return (
        <a
            href={href}
            className={`@container grid w-36 rotate-8 place-items-center drop-shadow-[0_10px_18px_rgb(72_28_29/18%)] transition-transform duration-600 hover:rotate-3 md:w-44 ${tones[tone]} ${className}`}
        >
            <svg
                aria-hidden="true"
                viewBox={`0 0 ${size} ${size}`}
                className="col-start-1 row-start-1 w-full"
            >
                <path
                    d={outline}
                    className="fill-(--sticker-fill) stroke-current"
                    strokeWidth="2.5"
                />
                <path d={innerLine} fill="none" className="stroke-current" strokeWidth="1.25" />
            </svg>
            <span className="col-start-1 row-start-1 max-w-[80%] text-center font-display text-[14cqw] leading-[1.05]">
                {children}
            </span>
        </a>
    )
}
