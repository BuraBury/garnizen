import { sections } from '../data/sections.ts'
import texts from '../data/texts.json'
import { useActiveSection } from '../hooks/useActiveSection.ts'

type Props = { className: string; onPick?: () => void }

const hrefs = sections.map(({ href }) => href)

const currentKind = (href: string) => (href.includes('#') ? 'location' : 'page')

export default function SectionLinks({ className, onPick }: Props) {
    const active = useActiveSection(hrefs)

    return (
        <nav aria-label={texts.menu.label}>
            <ul className={`flex uppercase ${className}`}>
                {sections.map(({ href, label }) => (
                    <li key={href}>
                        <a
                            href={href}
                            aria-current={href === active ? currentKind(href) : undefined}
                            onClick={onPick}
                            className="relative block py-3 after:absolute after:bottom-1 after:left-[calc(50%-0.1em)] after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current after:opacity-0 after:transition-opacity after:duration-600 hover:after:opacity-100 hover:after:duration-100 aria-[current]:after:opacity-100"
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
