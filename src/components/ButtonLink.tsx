import type { ReactNode } from 'react'

type Props = { href: string; children: ReactNode }

export default function ButtonLink({ href, children }: Props) {
    return (
        <a
            href={href}
            className="flex h-13 w-full max-w-sm items-center justify-center bg-cream text-button font-normal tracking-[0.28em] text-bordeaux uppercase outline-cream transition-colors duration-600 hover:bg-copper-light"
        >
            {children}
        </a>
    )
}
