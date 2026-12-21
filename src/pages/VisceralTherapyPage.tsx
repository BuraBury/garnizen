import Header from '../components/Header.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import TreatmentConditions from '../components/TreatmentConditions.tsx'
import TreatmentFacts from '../components/TreatmentFacts.tsx'
import TreatmentIntro from '../components/TreatmentIntro.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import Contact from '../sections/Contact.tsx'

const { heading, priceName, lead, intro, effects, posture, indications, contraindications } =
    texts.visceralTherapy

export default function VisceralTherapyPage() {
    return (
        <>
            <Header alwaysShowLogo />
            <main>
                <TreatmentIntro
                    id="terapia-wisceralna"
                    heading={heading}
                    lead={lead}
                    paragraphs={intro}
                    priceName={priceName}
                />
                <TreatmentFacts id="dzialanie" {...effects} />
                <Posture />
                <TreatmentConditions
                    indications={indications}
                    contraindications={contraindications}
                />
                <Contact />
            </main>
        </>
    )
}

function Posture() {
    return (
        <Section
            id="cialo-i-narzady"
            light
            className="bg-card-linen px-gutter py-16 text-surface md:py-20"
        >
            <div className="page-width grid gap-x-column gap-y-8 md:grid-cols-2">
                <div>
                    <SectionHeading>{posture.heading}</SectionHeading>
                    <p className="mt-6 max-w-[40ch] font-display text-2xl text-pretty md:text-3xl">
                        {keepShortWords(posture.text)}
                    </p>
                </div>
                <ul className="md:self-end">
                    {posture.items.map((item) => (
                        <li
                            key={item}
                            className="rise border-t border-surface/25 py-4 font-normal text-pretty first:border-t-0 first:pt-0"
                        >
                            {keepShortWords(item)}
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    )
}
