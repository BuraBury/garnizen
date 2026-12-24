import ArrowLink from '../components/ArrowLink.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading, Subtitle } from '../components/Section.tsx'
import TreatmentCard from '../components/TreatmentCard.tsx'
import { oliveField } from '../data/glows.ts'
import { contactFormHref } from '../data/links.ts'
import texts from '../data/texts.json'

const cardLooks = [
    { look: 'bg-card-linen' },
    { look: 'text-foreground', field: oliveField },
    { look: 'bg-card-rose' },
]

export default function Treatments() {
    const { heading, question, lead, intro, items } = texts.treatments

    return (
        <Section id="zabiegi" light className="bg-foreground text-surface">
            <PhotoIntro
                heading={
                    <>
                        <SectionHeading>{heading}</SectionHeading>
                        <Subtitle>{question}</Subtitle>
                    </>
                }
                lead={lead}
                paragraphs={intro}
                crownClassName="text-card-linen"
            >
                <ArrowLink href={contactFormHref} className="mt-5 w-60 xl:mb-6">
                    {texts.book}
                </ArrowLink>
            </PhotoIntro>
            <ol>
                {items.map((item, index) => (
                    <TreatmentCard
                        key={item.name}
                        number={index + 1}
                        {...cardLooks[index]}
                        {...item}
                    />
                ))}
            </ol>
        </Section>
    )
}
