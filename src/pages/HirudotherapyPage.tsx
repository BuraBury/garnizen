import BookingBand from '../components/BookingBand.tsx'
import Facts from '../components/Facts.tsx'
import TreatmentOpening from '../components/TreatmentOpening.tsx'
import { findPrice } from '../data/prices.ts'
import texts from '../data/texts.json'
import GoodToKnow from '../sections/GoodToKnow.tsx'
import PageLayout from './PageLayout.tsx'

const { heading, lead, intro, saliva, indications, contraindications, preparation, aftercare } =
    texts.hirudotherapy

export default function HirudotherapyPage() {
    return (
        <PageLayout ending={<BookingBand />}>
            <TreatmentOpening
                id="hirudoterapia"
                heading={heading}
                lead={lead}
                price={findPrice(heading)}
            />
            <GoodToKnow
                about={intro}
                indications={indications}
                contraindications={contraindications}
                preparation={preparation}
                aftercare={aftercare}
            />
            <Facts id="slina" {...saliva} />
        </PageLayout>
    )
}
