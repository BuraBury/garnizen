import BookingBand from '../components/BookingBand.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import Facts from '../components/Facts.tsx'
import TreatmentOpening from '../components/TreatmentOpening.tsx'
import { findPrice } from '../data/prices.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import GoodToKnow from '../sections/GoodToKnow.tsx'
import PageLayout from './PageLayout.tsx'

const {
    heading,
    priceName,
    lead,
    intro,
    effects,
    posture,
    preparation,
    indications,
    contraindications,
} = texts.visceralTherapy

export default function VisceralTherapyPage() {
    return (
        <PageLayout ending={<BookingBand />}>
            <TreatmentOpening
                id="terapia-wisceralna"
                heading={heading}
                lead={lead}
                price={findPrice(priceName)}
            />
            <GoodToKnow
                about={intro}
                indications={indications}
                contraindications={contraindications}
                preparation={preparation}
            />
            <Facts id="dzialanie" {...effects} />
            <Posture />
        </PageLayout>
    )
}

function Posture() {
    return (
        <Section
            id="cialo-i-narzady"
            light
            className="bg-card-linen px-gutter py-12 text-surface md:py-20"
        >
            <div className="page-width grid gap-x-column gap-y-8 md:grid-cols-2">
                <div>
                    <SectionHeading>{posture.heading}</SectionHeading>
                    <p className="mt-4 max-w-[40ch] font-display text-2xl text-pretty md:text-3xl">
                        {keepShortWords(posture.text)}
                    </p>
                </div>
                <ul className="divide-y divide-surface/25 md:self-end">
                    {posture.items.map((item) => (
                        <li key={item} className="rise py-4 font-normal text-pretty first:pt-0">
                            {keepShortWords(item)}
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}
