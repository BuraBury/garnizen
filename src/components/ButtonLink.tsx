import type { ReactNode } from 'react'

type Props = { href: string; children: ReactNode }

export default function ButtonLink({ href, children }: Props) {
    return (
        <a
            href={href}
            className="glass flex h-13 w-full max-w-sm shrink-0 items-center justify-center rounded-button text-button font-normal tracking-[0.28em] uppercase shadow-button transition-colors duration-600 [--glass-fill:var(--color-cta)] hover:[--glass-fill:var(--color-cta-hover)]"
        >
            {children}
        </a>
    )
}
