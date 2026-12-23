import { useScrollHint } from '../hooks/useScrollHint.ts'

export default function ScrollHint() {
    const visible = useScrollHint()

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 12 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`absolute bottom-full left-1/2 mb-5 h-7 w-3 origin-top -translate-x-1/2 transition-opacity duration-500 motion-safe:animate-stretch ${visible ? '' : 'opacity-0'}`}
        >
            <path d="M6 1v26M1 22l5 5 5-5" />
        </svg>
    )
}
