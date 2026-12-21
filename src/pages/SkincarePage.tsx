import Accordion from '../components/Accordion.tsx'
import Crown from '../components/Crown.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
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
            <TreatmentIntro id="pielegnacja" heading={heading} lead={lead} paragraphs={intro} />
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
            <div className="page-width grid gap-x-column gap-y-12 md:grid-cols-[3fr_7fr]">
                <div className="md:self-start md:top-[calc(var(--spacing-header)+2.5rem)] md:[@media(min-height:54rem)]:sticky">
                    <SectionHeading>{brands.heading}</SectionHeading>
                    <nav aria-label={brands.contents} className="mt-6 max-md:hidden">
                        <ul>
                            {brands.items.map(({ id, name }) => (
                                <li key={id}>
                                    <a
                                        href={`#${id}`}
                                        className="block py-1.5 text-surface/70 transition-colors duration-600 hover:text-surface"
                                    >
                                        {name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
                <div className="flex flex-col gap-16 max-md:hidden">
                    {brands.items.map(({ id, name, treatments }) => (
                        <section
                            key={id}
                            id={id}
                            aria-labelledby={`${id}-name`}
                            className="scroll-mt-10"
                        >
                            <h3
                                id={`${id}-name`}
                                className="text-button font-normal tracking-[0.2em] text-balance uppercase"
                            >
                                {name}
                            </h3>
                            <TreatmentList
                                treatments={treatments}
                                className="mt-4 divide-y divide-surface/25 border-y border-surface/25"
                            />
                        </section>
                    ))}
                </div>
                <div className="md:hidden">
                    {brands.items.map(({ id, name, treatments }) => (
                        <Accordion key={id} group="pielegnacja" title={name} tone="light">
                            <TreatmentList treatments={treatments} compact />
                        </Accordion>
                    ))}
                </div>
            </div>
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
