import { Section, SectionHeading } from '../components/Section.tsx'
import texts from '../data/texts.json'

export default function Treatments() {
    return (
        <Section id="zabiegi" className="min-h-svh bg-foreground text-surface">
            <div className="page-width">
                <SectionHeading>{texts.treatments.heading}</SectionHeading>
            </div>
        </Section>
    )
}
