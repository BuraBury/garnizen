import { useId } from 'react'

export default function Townhouse({ className }: { className: string }) {
    const archedWindow = useId()
    const sashWindow = useId()

    return (
        <svg
            aria-hidden="true"
            viewBox="13 13 334 607"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className={className}
        >
            <defs>
                <g id={archedWindow}>
                    <path d="M0 98V26a26 26 0 0 1 52 0V98ZM26 0V98M0 40H52" />
                    <path d="M-8 98H60V105H-8Z" />
                </g>
                <g id={sashWindow}>
                    <path d="M0 0H52V92H0ZM26 0V92M0 30H52" />
                    <path d="M-8 92H60V99H-8ZM-8 -10H60L26 -26Z" />
                </g>
            </defs>

            <path d="M14 14H346M20 22H340M28 32H332M34 58H326M40 58V620M320 58V620" />
            <path d="M49 45H311" strokeDasharray="10 8" strokeWidth="10" opacity=".3" />
            <path d="M40 222H320M40 230H320M40 390H320M40 398H320M40 604H124M236 604H320" />

            <path
                d="M236 188V116a26 26 0 0 1 52 0V188Z"
                stroke="none"
                className="townhouse-light fill-accent"
            />
            {[72, 154, 236].map((x) => (
                <use key={x} href={`#${archedWindow}`} x={x} y="90" />
            ))}
            {[72, 154, 236].map((x) => (
                <use key={x} href={`#${sashWindow}`} x={x} y="272" />
            ))}

            <path d="M124 620V482a56 56 0 0 1 112 0V620M134 620V482a46 46 0 0 1 92 0V620M134 482H226M180 436V620" />
            <path d="M144 498H170V542H144ZM144 554H170V604H144ZM190 498H216V542H190ZM190 554H216V604H190Z" />
            <path d="M64 440H104V524H64ZM84 440V524M64 466H104M57 524H111V531H57Z" />

            <rect x="252" y="514" width="28" height="48" className="fill-surface" />
            <text
                x="266"
                y="535"
                textAnchor="middle"
                stroke="none"
                className="fill-foreground text-[0.9375rem] font-normal"
            >
                15
            </text>
            <circle cx="266" cy="549" r="4" stroke="none" className="fill-accent" />

            <path
                d="M280 538H306V146H290"
                pathLength="1"
                className="townhouse-route stroke-copper"
                strokeWidth="2"
            />
        </svg>
    )
}
