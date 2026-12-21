import ArrowLink from '../components/ArrowLink.tsx'
import Crown from '../components/Crown.tsx'
import PriceAccordion from '../components/PriceAccordion.tsx'
import PriceGroup, { type Group } from '../components/PriceGroup.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import texts from '../data/texts.json'

export default function Prices() {
    const groups: Group[] = texts.prices.groups

    return (
        <Section id="cennik" className="relative px-gutter py-section">
            <Crown className="absolute inset-x-0 top-0 text-hairline" />
            <div className="page-width grid gap-x-column gap-y-12 md:grid-cols-[3fr_7fr]">
                <div className="contents md:block md:w-fit md:self-start md:top-[calc(var(--spacing-header)+2.5rem)] md:[@media(min-height:36rem)]:sticky">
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
                    <ArrowLink
                        href="#kontakt"
                        className="w-full [&:hover_svg]:text-accent max-md:order-last max-md:max-w-60 md:mt-10"
                    >
                        {texts.book}
                    </ArrowLink>
                </div>
                <div className="flex flex-col gap-16 max-md:hidden">
                    {groups.map((group) => (
                        <PriceGroup key={group.id} {...group} />
                    ))}
                </div>
                <div className="md:hidden">
                    {groups.map((group) => (
                        <PriceAccordion key={group.id} {...group} />
                    ))}
                </div>
            </div>
        </Section>
    )
}
