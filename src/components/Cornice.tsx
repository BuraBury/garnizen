import { useId } from 'react'

export default function Cornice({ className }: { className: string }) {
    const dentils = useId()

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 2400 48"
            preserveAspectRatio="xMinYMid slice"
            fill="none"
            stroke="currentColor"
            className={className}
        >
            <defs>
                <pattern id={dentils} width="24" height="48" patternUnits="userSpaceOnUse">
                    <path d="M7 13V29H17.8V13" />
                </pattern>
            </defs>
            <path d="M0 1H2400M0 7H2400M0 13H2400M0 37H2400M0 46H2400" />
            <rect width="2400" height="48" fill={`url(#${dentils})`} stroke="none" />
        </svg>
    )
}
