import BookingBand from '../components/BookingBand.tsx'
import TreatmentOpening from '../components/TreatmentOpening.tsx'
import texts from '../data/texts.json'
import GoodToKnow from '../sections/GoodToKnow.tsx'
import PageLayout from './PageLayout.tsx'

const { heading, lead, intro, preparation } = texts.pressotherapy

export default function PressotherapyPage() {
    return (
        <PageLayout ending={<BookingBand />}>
            <TreatmentOpening id="presoterapia" heading={heading} lead={lead} />
            <GoodToKnow about={intro} preparation={preparation} />
        </PageLayout>
    )
}
