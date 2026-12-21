import type { ReactNode } from 'react'

type Props = { href?: string; className?: string; children: ReactNode }

export default function ArrowLink({ href, className = '', children }: Props) {
    return (
        <a
            href={href}
            className={`group flex items-end justify-between gap-4 border-t-[1.5px] border-current pt-1.5 text-sm font-normal ${className}`}
        >
            {children}
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                className="size-7 shrink-0 transition-[rotate,color] duration-600 group-hover:rotate-45"
            >
                <path d="M6 18 18 6M8 6h10v10" />
            </svg>
        </a>
    )
}
