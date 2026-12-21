import { useEffect, useState } from 'react'

type Props = { text: string; label: string; doneLabel: string }

export default function CopyButton({ text, label, doneLabel }: Props) {
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!copied) return
        const timer = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timer)
    }, [copied])

    async function copy() {
        await navigator.clipboard.writeText(text)
        setCopied(true)
    }

    return (
        <button
            type="button"
            onClick={copy}
            className="flex cursor-pointer items-center gap-2 text-xs tracking-[0.32em] uppercase transition-colors duration-600 hover:text-accent"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                className="size-5 shrink-0"
            >
                {copied ? (
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                ) : (
                    <path d="M9 9h10v10H9zM15 9V5H5v10h4" />
                )}
            </svg>
            <span aria-live="polite">{copied ? doneLabel : label}</span>
        </button>
    )
}
