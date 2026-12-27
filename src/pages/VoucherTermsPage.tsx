import TermsArticle from '../components/TermsArticle.tsx'
import terms from '../data/voucherTerms.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PageLayout from './PageLayout.tsx'

const { heading, items } = terms

const sections = items.map(({ name, text, cases }, index) => ({
    id: `punkt-${index + 1}`,
    name: `${index + 1}. ${name}`,
    content: (
        <>
            <p>{keepShortWords(text)}</p>
            {cases && (
                <ul className="mt-2 grid list-disc gap-1 pl-5">
                    {cases.map((refusal) => (
                        <li key={refusal}>{keepShortWords(refusal)}</li>
                    ))}
                </ul>
            )}
        </>
    ),
}))

export default function VoucherTermsPage() {
    return (
        <PageLayout>
            <TermsArticle heading={heading} sections={sections} />
        </PageLayout>
    )
}
