import { createContext, use, type ReactNode } from 'react'

type SectionProps = { id: string; className?: string; children: ReactNode }

const HeadingId = createContext<string | undefined>(undefined)

export function Section({ id, className = '', children }: SectionProps) {
    const headingId = `${id}-heading`

    return (
        <section
            id={id}
            aria-labelledby={headingId}
            className={`-scroll-mt-header px-gutter py-section ${className}`}
        >
            <HeadingId value={headingId}>{children}</HeadingId>
        </section>
    )
}

export function SectionHeading({ children }: { children: ReactNode }) {
    return (
        <h2 id={use(HeadingId)} className="font-display text-display">
            {children}
        </h2>
    )
}
