import { createContext, use, type ReactNode } from 'react'

type SectionProps = { id: string; className?: string; light?: boolean; children: ReactNode }

const HeadingId = createContext<string | undefined>(undefined)

export function Section({ id, className, light, children }: SectionProps) {
    const headingId = `${id}-heading`

    return (
        <section
            id={id}
            aria-labelledby={headingId}
            data-light={light || undefined}
            className={className}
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

export function Subtitle({ children }: { children: ReactNode }) {
    return (
        <span className="mt-4 block font-sans md:mt-6 text-base tracking-[0.32em] text-balance uppercase md:text-lg">
            {children}
        </span>
    )
}
