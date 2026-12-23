import { useId } from 'react'
import signet from '../assets/signet.webp'
import texts from '../data/texts.json'
import { stickerInnerLine, stickerOutline, stickerSize } from '../lib/stickerShape.ts'

export default function PostageStamp({ className = '' }: { className?: string }) {
    return (
        <div aria-hidden="true" className={`relative h-[126px] w-26 ${className}`}>
            <svg viewBox="0 0 104 126" fill="none" className="absolute inset-0 overflow-visible">
                <rect width="104" height="126" className="fill-surface" />
                <g className="stroke-porcelain" strokeWidth="5" strokeLinecap="round">
                    <path d="M0 0H104M0 126H104" strokeDasharray="0 8.667" />
                    <path d="M0 0V126M104 0V126" strokeDasharray="0 9" />
                </g>
                <rect x="9" y="9" width="86" height="108" className="stroke-accent" />
            </svg>
            <img
                src={signet}
                alt=""
                width={248}
                height={256}
                className="absolute inset-0 m-auto h-auto w-13.5"
            />
            <Postmark />
        </div>
    )
}

function Postmark() {
    const ring = useId()

    return (
        <svg
            viewBox={`0 0 ${stickerSize} ${stickerSize}`}
            fill="none"
            className="absolute top-16 -left-20.5 size-26 max-w-none -rotate-7 text-postmark"
        >
            <path d={stickerOutline} stroke="currentColor" strokeWidth="3.5" />
            <path d={stickerInnerLine} stroke="currentColor" strokeWidth="2.25" />
            <path id={ring} d="M48 120a72 72 0 1 1 144 0" />
            <g fill="currentColor" textAnchor="middle">
                <text fontSize="24" letterSpacing="5.5" className="font-normal uppercase">
                    <textPath href={`#${ring}`} startOffset="50%">
                        {texts.brand.short}
                    </textPath>
                </text>
                <text x="120" y="143" fontSize="37" className="font-display">
                    {texts.city}
                </text>
            </g>
        </svg>
    )
}
