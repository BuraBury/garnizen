import { useTranslation } from 'react-i18next'
import ButtonLink from './ButtonLink.tsx'
import PriceGroup, { type Group } from './PriceGroup.tsx'

export default function PriceList() {
    const { t } = useTranslation()
    const groups: Group[] = t('prices.groups', { returnObjects: true })

    return (
        <section
            id="cennik"
            aria-labelledby="cennik-name"
            className="mx-auto grid w-full max-w-6xl scroll-mt-10 gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-12 pb-12 md:grid-cols-[3fr_7fr]"
        >
            <div className="self-start md:top-[calc(var(--spacing-header)+2.5rem)] md:[@media(min-height:36rem)]:sticky">
                <h2 id="cennik-name" className="font-display text-display">
                    {t('prices.heading')}
                </h2>
                <nav aria-label={t('prices.categories')} className="mt-6 max-md:hidden">
                    <ul>
                        {groups.map(({ id, name }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    className="block py-1.5 text-foreground-muted transition-colors duration-600 hover:text-foreground"
                                >
                                    {name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            <div className="flex flex-col gap-16">
                {groups.map((group) => (
                    <PriceGroup key={group.id} {...group} />
                ))}
                <ButtonLink href="#rezerwacja">{t('book')}</ButtonLink>
            </div>
        </section>
    )
}
