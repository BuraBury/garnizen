import { useTranslation } from 'react-i18next'
import { sections } from '../data/sections.ts'

type Props = { className: string; onPick?: () => void }

export default function SectionLinks({ className, onPick }: Props) {
    const { t } = useTranslation()

    return (
        <nav aria-label={t('menu.label')}>
            <ul className={`flex items-center uppercase ${className}`}>
                {sections.map(({ href, label }) => (
                    <li key={href}>
                        <a
                            href={href}
                            onClick={onPick}
                            className="relative block py-3 after:absolute after:bottom-1 after:left-[calc(50%-0.1em)] after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current after:opacity-0 after:transition-opacity after:duration-600 hover:after:opacity-100"
                        >
                            {t(label)}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
