import Accordion from '../components/Accordion.tsx'
import ContentsNav from '../components/ContentsNav.tsx'
import Crown from '../components/Crown.tsx'
import ListGroup from '../components/ListGroup.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import SidebarLayout from '../components/SidebarLayout.tsx'
import StudioPhoto from '../components/StudioPhoto.tsx'
import TreatmentConditions from '../components/TreatmentConditions.tsx'
import TreatmentIntro from '../components/TreatmentIntro.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PageLayout from './PageLayout.tsx'

const { heading, lead, intro, brands, contraindications } = texts.skincare

type Treatment = { name: string; text: string }

export default function SkincarePage() {
    return (
        <PageLayout alwaysShowLogo>
            <TreatmentIntro
                id="pielegnacja"
                heading={heading}
                lead={lead}
                paragraphs={intro}
                photo={<StudioPhoto />}
            />
            <Brands />
            <TreatmentConditions contraindications={contraindications} />
        </PageLayout>
    )
}

function Brands() {
    return (
        <Section
            id="zabiegi-pielegnacyjne"
            light
            className="relative bg-foreground px-gutter py-section text-surface"
        >
            <Crown className="text-card-linen" />
            <SidebarLayout
                sidebar={
                    <>
                        <SectionHeading>{brands.heading}</SectionHeading>
                        <ContentsNav
                            label={brands.contents}
                            items={brands.items}
                            className="mt-6 max-md:hidden"
                        />
                    </>
                }
            >
                <div className="flex flex-col gap-16 max-md:hidden">
                    {brands.items.map(({ id, name, treatments }) => (
                        <ListGroup key={id} id={id} name={name}>
                            <TreatmentList
                                treatments={treatments}
                                className="mt-4 divide-y divide-rule border-y border-rule"
                            />
                        </ListGroup>
                    ))}
                </div>
                <div className="md:hidden">
                    {brands.items.map(({ id, name, treatments }) => (
                        <Accordion key={id} name="pielegnacja" title={name}>
                            <TreatmentList treatments={treatments} compact />
                        </Accordion>
                    ))}
                </div>
            </SidebarLayout>
        </Section>
    )
}

type TreatmentListProps = { treatments: Treatment[]; compact?: boolean; className?: string }

function TreatmentList({ treatments, compact = false, className }: TreatmentListProps) {
    const row = compact ? 'py-3 first:pt-0' : 'py-6'
    const name = compact ? 'text-xl/snug' : 'text-2xl/tight md:text-3xl/tight'

    return (
        <dl className={className}>
            {treatments.map((treatment) => (
                <div key={treatment.name} className={row}>
                    <dt className={`font-display lining-nums ${name}`}>{treatment.name}</dt>
                    <dd className="mt-2 max-w-[60ch] font-normal text-pretty">
                        {keepShortWords(treatment.text)}
                    </dd>
                </div>
            ))}
        </dl>
    )
}
