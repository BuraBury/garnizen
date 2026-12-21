import { useId } from 'react'

export default function Crown({ className }: { className: string }) {
    const dentils = useId()

    return (
        <svg
            aria-hidden="true"
            width="100%"
            height="80"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`absolute inset-x-0 top-0 ${className}`}
        >
            <defs>
                <pattern id={dentils} width="36" height="80" patternUnits="userSpaceOnUse">
                    <path d="M13 33V53H27V33" />
                </pattern>
            </defs>
            <line x1="0" y1="13" x2="100%" y2="13" />
            <line x1="0" y1="23" x2="100%" y2="23" />
            <line x1="0" y1="33" x2="100%" y2="33" />
            <rect width="100%" height="100%" fill={`url(#${dentils})`} stroke="none" />
            <line x1="0" y1="65" x2="100%" y2="65" strokeOpacity="0.5" />
        </svg>
    )
}
