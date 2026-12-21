import type { MouseEvent } from 'react'
import { sections } from '../data/sections.ts'
import texts from '../data/texts.json'

type Props = { className: string; onPick?: () => void }

const fitsUnderHeader = (element: HTMLElement) =>
    element.offsetHeight <=
    innerHeight - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)

function scrollToCenter(event: MouseEvent<HTMLAnchorElement>) {
    const { href } = event.currentTarget
    const target = document.getElementById(new URL(href).hash.slice(1))
    if (!target || !fitsUnderHeader(target)) return

    event.preventDefault()
    history.pushState(null, '', href)
    target.scrollIntoView({ block: 'center' })
}

export default function SectionLinks({ className, onPick }: Props) {
    return (
        <nav aria-label={texts.menu.label}>
            <ul className={`flex uppercase ${className}`}>
                {sections.map(({ href, label, centered }) => (
                    <li key={href}>
                        <a
                            href={href}
                            onClick={(event) => {
                                onPick?.()
                                if (centered) scrollToCenter(event)
                            }}
                            className="relative block py-3 after:absolute after:bottom-1 after:left-[calc(50%-0.1em)] after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current after:opacity-0 after:transition-opacity after:duration-600 hover:after:opacity-100"
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
