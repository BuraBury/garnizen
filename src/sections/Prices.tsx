import BookingLink from '../components/BookingLink.tsx'
import ContentsNav from '../components/ContentsNav.tsx'
import Crown from '../components/Crown.tsx'
import MirrorSticker from '../components/MirrorSticker.tsx'
import PriceAccordion from '../components/PriceAccordion.tsx'
import PriceGroup from '../components/PriceGroup.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import SidebarLayout from '../components/SidebarLayout.tsx'
import { priceCategories } from '../data/prices.ts'
import texts from '../data/texts.json'

export default function Prices() {
    return (
        <Section id="cennik" className="relative px-gutter py-section">
            <Crown className="text-hairline" />
            <SidebarLayout
                sidebarClassName="contents md:block md:w-fit"
                sidebar={
                    <>
                        <SectionHeading>
                            <span className="text-accent">{texts.prices.heading}</span>
                        </SectionHeading>
                        <ContentsNav
                            label={texts.prices.categories}
                            items={priceCategories}
                            className="mt-6 max-md:hidden"
                        />
                        <BookingLink className="w-full max-md:order-last max-md:max-w-60 md:mt-10" />
                        <MirrorSticker
                            href="/voucher"
                            tone="dark"
                            className="max-md:absolute max-md:top-22 max-md:right-5 max-md:w-32 md:mx-auto md:mt-16"
                        >
                            {texts.voucher.heading}
                        </MirrorSticker>
                    </>
                }
            >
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
            </SidebarLayout>
        </Section>
    )
}
