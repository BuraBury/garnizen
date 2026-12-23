import MirrorSticker from '../components/MirrorSticker.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import TreatmentCard from '../components/TreatmentCard.tsx'
import { oliveField } from '../data/glows.ts'
import { contactHref } from '../data/links.ts'
import texts from '../data/texts.json'

const cardLooks = [
    { look: 'bg-card-linen' },
    { look: 'text-foreground', field: oliveField },
    { look: 'bg-card-rose' },
]

export default function Treatments() {
    const { heading, question, intro, items } = texts.treatments

    return (
        <Section id="zabiegi" light className="bg-foreground text-surface">
            <PhotoIntro
                heading={<SectionHeading>{heading}</SectionHeading>}
                lead={question}
                paragraphs={intro}
                crownClassName="text-card-linen"
                sticker={
                    <MirrorSticker
                        href={contactHref}
                        className="absolute -top-6 right-gutter xl:top-auto xl:-right-11 xl:bottom-4"
                    >
                        {texts.book}
                    </MirrorSticker>
                }
            />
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
