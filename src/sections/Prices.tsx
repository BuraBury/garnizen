import ButtonLink from '../components/ButtonLink.tsx'
import Crown from '../components/Crown.tsx'
import PriceGroup, { type Group } from '../components/PriceGroup.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import texts from '../data/texts.json'

export default function Prices() {
    const groups: Group[] = texts.prices.groups

    return (
        <Section id="cennik" className="relative px-gutter py-section">
            <Crown className="absolute inset-x-0 top-0 text-hairline" />
            <div className="page-width grid gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-12 md:grid-cols-[3fr_7fr]">
                <div className="self-start md:top-[calc(var(--spacing-header)+2.5rem)] md:[@media(min-height:36rem)]:sticky">
                    <SectionHeading>
                        <span className="text-accent">{texts.prices.heading}</span>
                    </SectionHeading>
                    <nav aria-label={texts.prices.categories} className="mt-6 max-md:hidden">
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
                    <ButtonLink href="#rezerwacja">{texts.book}</ButtonLink>
                </div>
            </div>
        </Section>
    )
}
