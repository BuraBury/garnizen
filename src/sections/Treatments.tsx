import Crown from '../components/Crown.tsx'
import MirrorSticker from '../components/MirrorSticker.tsx'
import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import StudioPhoto from '../components/StudioPhoto.tsx'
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
            <Crown className="text-card-linen" />
            <div className="@container px-gutter py-section">
                <PhotoIntro
                    heading={<SectionHeading>{heading}</SectionHeading>}
                    text={question}
                    photo={<StudioPhoto />}
                    body={intro.map((paragraph) => (
                        <p key={paragraph} className="font-normal text-pretty">
                            {keepShortWords(paragraph)}
                        </p>
                    ))}
                    sticker={
                        <MirrorSticker
                            href="#kontakt"
                            className="absolute -top-6 right-gutter xl:top-auto xl:-right-11 xl:bottom-4"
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
