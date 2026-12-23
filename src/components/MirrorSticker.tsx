import { stickerInnerLine, stickerOutline, stickerSize } from '../lib/stickerShape.ts'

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
            className={`@container grid w-36 rotate-8 place-items-center transition-transform duration-600 hover:rotate-3 hover:duration-100 md:w-44 ${tones[tone]} ${className}`}
        >
            <svg
                aria-hidden="true"
                viewBox={`0 0 ${stickerSize} ${stickerSize}`}
                className="col-start-1 row-start-1 w-full"
            >
                <path
                    d={stickerOutline}
                    className="fill-(--sticker-fill) stroke-current"
                    strokeWidth="2.5"
                />
                <path
                    d={stickerInnerLine}
                    fill="none"
                    className="stroke-current"
                    strokeWidth="1.25"
                />
            </svg>
            <span className="col-start-1 row-start-1 max-w-[80%] text-center font-display text-[14cqw] leading-[1.05]">
                {children}
            </span>
        </a>
    )
}
