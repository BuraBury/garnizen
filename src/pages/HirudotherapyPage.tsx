import Header from '../components/Header.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import TreatmentConditions from '../components/TreatmentConditions.tsx'
import TreatmentFacts from '../components/TreatmentFacts.tsx'
import TreatmentIntro from '../components/TreatmentIntro.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import Contact from '../sections/Contact.tsx'

const { heading, lead, intro, saliva, indications, contraindications, aftercare } =
    texts.hirudotherapy

export default function HirudotherapyPage() {
    return (
        <>
            <Header alwaysShowLogo />
            <main>
                <TreatmentIntro
                    id="hirudoterapia"
                    heading={heading}
                    lead={lead}
                    paragraphs={intro}
                    priceName={heading}
                />
                <TreatmentFacts id="slina" {...saliva} />
                <TreatmentConditions
                    indications={indications}
                    contraindications={contraindications}
                />
                <Aftercare />
                <Contact />
            </main>
        </>
    )
}

function Aftercare() {
    return (
        <Section
            id="po-zabiegu"
            light
            className="relative bg-card-linen px-gutter py-16 text-surface md:py-20"
        >
            <div className="page-width">
                <SectionHeading>{aftercare.heading}</SectionHeading>
                <ol className="mt-8 gap-x-column md:columns-2">
                    {aftercare.items.map((item, index) => (
                        <li
                            key={item}
                            className="rise mb-4 flex break-inside-avoid gap-5 last:mb-0"
                        >
                            <span
                                aria-hidden="true"
                                className="grid size-10 shrink-0 place-items-center rounded-full border border-current font-display text-lg lining-nums"
                            >
                                {index + 1}
                            </span>
                            <p className="pt-1.5 font-normal text-pretty">{keepShortWords(item)}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </Section>
    )
}
