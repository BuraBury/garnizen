import BookingLink from '../components/BookingLink.tsx'
import Crown from '../components/Crown.tsx'
import MirrorSticker from '../components/MirrorSticker.tsx'
import PriceAccordion from '../components/PriceAccordion.tsx'
import PriceGroup from '../components/PriceGroup.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import { priceCategories } from '../data/prices.ts'
import texts from '../data/texts.json'

export default function Prices() {
    return (
        <Section id="cennik" className="relative px-gutter py-section">
            <Crown className="text-hairline" />
            <div className="page-width grid gap-x-column gap-y-12 md:grid-cols-[3fr_7fr]">
                <div className="contents md:block md:w-fit md:self-start md:top-[calc(var(--spacing-header)+2.5rem)] md:[@media(min-height:54rem)]:sticky">
                    <SectionHeading>
                        <span className="text-accent">{texts.prices.heading}</span>
                    </SectionHeading>
                    <nav aria-label={texts.prices.categories} className="mt-6 max-md:hidden">
                        <ul>
                            {priceCategories.map(({ id, name }) => (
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
                    <BookingLink className="w-full max-md:order-last max-md:max-w-60 md:mt-10" />
                    <MirrorSticker
                        href="/voucher"
                        tone="dark"
                        className="max-md:absolute max-md:top-22 max-md:right-5 max-md:w-32 md:mx-auto md:mt-16"
                    >
                        {texts.voucher.heading}
                    </MirrorSticker>
                </div>
                <div className="flex flex-col gap-16 max-md:hidden">
                    {priceCategories.map((group) => (
                        <PriceGroup key={group.id} {...group} />
                    ))}
                </div>
                <div className="md:hidden">
                    {priceCategories.map((group) => (
                        <PriceAccordion key={group.id} {...group} />
                    ))}
                </div>
            </div>
        </Section>
    )
}
