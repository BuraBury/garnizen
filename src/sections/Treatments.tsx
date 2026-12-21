import Crown from '../components/Crown.tsx'
import MirrorSticker from '../components/MirrorSticker.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import TreatmentCard from '../components/TreatmentCard.tsx'
import { oliveField } from '../data/glows.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'

const cardLooks = [
    { look: 'bg-card-linen' },
    { look: 'text-foreground', field: oliveField },
    { look: 'bg-card-rose' },
]

export default function Treatments() {
    const { heading, question, intro, items } = texts.treatments

    return (
        <Section id="zabiegi" light className="relative bg-foreground text-surface">
            <Crown className="absolute inset-x-0 top-0 text-card-linen" />
            <div className="px-gutter py-section">
                <PhotoIntro
                    heading={<SectionHeading>{heading}</SectionHeading>}
                    text={question}
                    body={intro.map((paragraph) => (
                        <p key={paragraph} className="font-normal text-pretty">
                            {keepShortWords(paragraph)}
                        </p>
                    ))}
                    sticker={
                        <MirrorSticker
                            href="#rezerwacja"
                            className="absolute -top-6 -right-2 md:top-auto md:-right-7 md:-bottom-10"
                        >
                            {texts.book}
                        </MirrorSticker>
                    }
                />
            </div>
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
