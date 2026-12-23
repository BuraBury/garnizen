import { Section, SectionHeading } from '../components/Section.tsx'
import TreatmentIntro from '../components/TreatmentIntro.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PageLayout from './PageLayout.tsx'

const { heading, order, lead, intro, terms } = texts.voucher

export default function VoucherPage() {
    return (
        <PageLayout>
            <TreatmentIntro
                id="voucher"
                heading={heading}
                lead={lead}
                paragraphs={intro}
                cta={{ href: '/kontakt', label: order }}
            />
            <Terms />
        </PageLayout>
    )
}

function Terms() {
    return (
        <Section
            id="regulamin"
            light
            className="bg-card-linen px-gutter py-10 text-surface md:py-16"
        >
            <div className="page-width">
                <SectionHeading>{terms.heading}</SectionHeading>
                <ol className="mt-6 list-decimal gap-x-column pl-5 text-sm font-normal md:columns-2 lg:columns-3">
                    {terms.items.map((item) => (
                        <li key={item} className="mb-2 break-inside-avoid pl-1 text-pretty">
                            {keepShortWords(item)}
                        </li>
                    ))}
                </ol>
            </div>
        </Section>
    )
}
