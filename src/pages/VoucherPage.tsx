import TextLink from '../components/TextLink.tsx'
import TreatmentIntro from '../components/TreatmentIntro.tsx'
import { voucherTermsHref } from '../data/links.ts'
import texts from '../data/texts.json'
import PageLayout from './PageLayout.tsx'

const { heading, order, terms, lead, intro } = texts.voucher

export default function VoucherPage() {
    return (
        <PageLayout>
            <TreatmentIntro
                id="voucher"
                heading={heading}
                lead={lead}
                paragraphs={intro}
                cta={order}
            >
                <TextLink href={voucherTermsHref}>{terms}</TextLink>
            </TreatmentIntro>
        </PageLayout>
    )
}
