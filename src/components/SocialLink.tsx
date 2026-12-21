import type { ReactNode } from 'react'
import texts from '../data/texts.json'

type Props = { href: string; label: string; icon: ReactNode }

export default function SocialLink({ href, label, icon }: Props) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="grid size-14 place-items-center rounded-full border border-current transition-colors duration-300 hover:text-accent"
        >
            <span className="sr-only">
                {label} {texts.opensInNewTab}
            </span>
            {icon}
        </a>
    )
}
