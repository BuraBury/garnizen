import { createContext, use, type ReactNode } from 'react'

type SectionProps = { id: string; className: string; light?: boolean; children: ReactNode }

const HeadingId = createContext<string | undefined>(undefined)

export function Section({ id, className, light, children }: SectionProps) {
    const headingId = `${id}-heading`

    return (
        <section
            id={id}
            aria-labelledby={headingId}
            data-light={light || undefined}
            className={`-scroll-mt-header ${className}`}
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
