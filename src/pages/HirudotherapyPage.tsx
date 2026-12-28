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
        <PageLayout>
            <TreatmentOpening
                id="hirudoterapia"
                heading={heading}
                lead={lead}
                paragraphs={intro}
                price={findPrice(heading)}
            />
            <Facts id="slina" {...saliva} />
            <GoodToKnow
                indications={indications}
                contraindications={contraindications}
                preparation={preparation}
                aftercare={aftercare}
            />
        </PageLayout>
    )
}
