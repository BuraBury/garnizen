import TreatmentConditions from '../components/TreatmentConditions.tsx'
import Facts from '../components/Facts.tsx'
import TreatmentOpening from '../components/TreatmentOpening.tsx'
import VisitGuide from '../components/VisitGuide.tsx'
import { findPrice } from '../data/prices.ts'
import texts from '../data/texts.json'
import PageLayout from './PageLayout.tsx'

const { heading, lead, intro, saliva, preparation, indications, contraindications, aftercare } =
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
            <VisitGuide id="przed-spotkaniem" {...preparation} />
            <TreatmentConditions indications={indications} contraindications={contraindications} />
            <VisitGuide id="po-zabiegu" {...aftercare} />
        </PageLayout>
    )
}
