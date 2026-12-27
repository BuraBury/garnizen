import { Section, SectionHeading } from '../components/Section.tsx'
import TreatmentConditions from '../components/TreatmentConditions.tsx'
import TreatmentFacts from '../components/TreatmentFacts.tsx'
import TreatmentIntro from '../components/TreatmentIntro.tsx'
import VisitGuide from '../components/VisitGuide.tsx'
import { findPrice } from '../data/prices.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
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
        <PageLayout>
            <TreatmentIntro
                id="terapia-wisceralna"
                heading={heading}
                lead={lead}
                paragraphs={intro}
                price={findPrice(priceName)}
            />
            <TreatmentFacts id="dzialanie" {...effects} />
            <Posture />
            <TreatmentConditions indications={indications} contraindications={contraindications} />
            <VisitGuide id="przed-spotkaniem" {...preparation} />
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
