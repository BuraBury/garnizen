import TreatmentOpening from '../components/TreatmentOpening.tsx'
import texts from '../data/texts.json'
import GoodToKnow from '../sections/GoodToKnow.tsx'
import PageLayout from './PageLayout.tsx'

const { heading, lead, intro, preparation } = texts.pressotherapy

export default function PressotherapyPage() {
    return (
        <PageLayout>
            <TreatmentOpening id="presoterapia" heading={heading} lead={lead} paragraphs={intro} />
            <GoodToKnow preparation={preparation} />
        </PageLayout>
    )
}
