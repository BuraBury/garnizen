import NumberBadge from '../components/NumberBadge.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import StudioPhoto from '../components/StudioPhoto.tsx'
import TreatmentConditions from '../components/TreatmentConditions.tsx'
import TreatmentFacts from '../components/TreatmentFacts.tsx'
import TreatmentIntro from '../components/TreatmentIntro.tsx'
import { findPrice } from '../data/prices.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PageLayout from './PageLayout.tsx'

const { heading, lead, intro, saliva, indications, contraindications, aftercare } =
    texts.hirudotherapy

export default function HirudotherapyPage() {
    return (
        <PageLayout alwaysShowLogo>
            <TreatmentIntro
                id="hirudoterapia"
                heading={heading}
                lead={lead}
                paragraphs={intro}
                photo={<StudioPhoto />}
                price={findPrice(heading)}
            />
            <TreatmentFacts id="slina" {...saliva} />
            <TreatmentConditions indications={indications} contraindications={contraindications} />
            <Aftercare />
        </PageLayout>
    )
}

function Aftercare() {
    return (
        <Section
            id="po-zabiegu"
            light
            className="bg-card-linen px-gutter py-16 text-surface md:py-20"
        >
            <div className="page-width">
                <SectionHeading>{aftercare.heading}</SectionHeading>
                <ol className="mt-8 gap-x-column md:columns-2">
                    {aftercare.items.map((item, index) => (
                        <li
                            key={item}
                            className="rise mb-4 flex break-inside-avoid gap-5 last:mb-0"
                        >
                            <NumberBadge number={index + 1} className="size-10 text-lg" />
                            <p className="pt-1.5 font-normal text-pretty">{keepShortWords(item)}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </Section>
    )
}
