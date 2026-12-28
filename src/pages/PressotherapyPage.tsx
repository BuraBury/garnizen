import TreatmentOpening from '../components/TreatmentOpening.tsx'
import VisitGuide from '../components/VisitGuide.tsx'
import texts from '../data/texts.json'
import PageLayout from './PageLayout.tsx'

const { heading, lead, intro, preparation } = texts.pressotherapy

export default function PressotherapyPage() {
    return (
        <PageLayout>
            <TreatmentOpening id="presoterapia" heading={heading} lead={lead} paragraphs={intro} />
            <VisitGuide id="przed-spotkaniem" {...preparation} />
        </PageLayout>
    )
}
