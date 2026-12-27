import PhotoIntro from '../components/PhotoIntro.tsx'
import { Section, SectionHeading, Subtitle } from '../components/Section.tsx'
import TreatmentCard from '../components/TreatmentCard.tsx'
import TreatmentsIntro from '../components/TreatmentsIntro.tsx'
import { oliveField } from '../data/glows.ts'
import texts from '../data/texts.json'
import FirstVisit from './FirstVisit.tsx'

const cardLooks = [
    { look: 'bg-card-linen' },
    { look: 'text-foreground', field: oliveField },
    { look: 'bg-card-rose' },
    { look: 'bg-plum text-foreground' },
]

export default function Treatments() {
    const { heading, subtitle, lead, items } = texts.treatments

    return (
        <Section id="zabiegi" light className="bg-foreground text-surface">
            <TreatmentsIntro className="hidden arch:block" />
            <div className="arch:hidden">
                <PhotoIntro
                    heading={
                        <>
                            <SectionHeading>{heading}</SectionHeading>
                            <Subtitle>{subtitle}</Subtitle>
                        </>
                    }
                    lead={lead}
                    crownClassName="text-card-linen"
                />
            </div>
            <FirstVisit />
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
