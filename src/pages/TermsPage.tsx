import ArrowLink from '../components/ArrowLink.tsx'
import Crown from '../components/Crown.tsx'
import { Section, SectionHeading } from '../components/Section.tsx'
import TermsArticle from '../components/TermsArticle.tsx'
import { withdrawalFormHref, withdrawalSectionHref } from '../data/links.ts'
import terms from '../data/terms.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PageLayout from './PageLayout.tsx'

type DetailedItem = { name?: string; formLink?: string; text: string; cases?: string[] }
type TermItem = string | DetailedItem

const { heading, effective, intro, withdrawalForm } = terms

const sections = terms.sections.map(({ heading: name, items }, index) => ({
    id: `paragraf-${index + 1}`,
    name,
    content: (
        <ol className="grid list-decimal gap-3 pl-6 md:mt-4">
            {items.map((item: TermItem) => (
                <li key={typeof item === 'string' ? item : item.text} className="pl-1">
                    {typeof item === 'string' ? keepShortWords(item) : <DetailedTerm {...item} />}
                </li>
            ))}
        </ol>
    ),
}))

export default function TermsPage() {
    return (
        <PageLayout>
            <TermsArticle
                heading={heading}
                intro={
                    <>
                        <p className="mt-6 italic">{effective}</p>
                        {intro.map((paragraph) => (
                            <p key={paragraph} className="mt-6 max-w-[70ch] text-pretty">
                                {keepShortWords(paragraph)}
                            </p>
                        ))}
                    </>
                }
                sections={sections}
            />
            <WithdrawalForm />
        </PageLayout>
    )
}

function DetailedTerm({ name, formLink, text, cases }: DetailedItem) {
    return (
        <>
            {name && <strong className="font-medium">{name}. </strong>}
            {formLink && (
                <>
                    <a
                        href={withdrawalSectionHref}
                        className="underline underline-offset-4 transition-colors duration-300 hover:text-accent"
                    >
                        {formLink}
                    </a>{' '}
                </>
            )}
            {keepShortWords(text)}
            {cases && (
                <ul className="mt-2 grid list-disc gap-1 pl-5">
                    {cases.map((refusal) => (
                        <li key={refusal}>{keepShortWords(refusal)}</li>
                    ))}
                </ul>
            )}
        </>
    )
}

function WithdrawalForm() {
    return (
        <Section
            id="odstapienie"
            light
            className="relative bg-foreground px-gutter pt-crown pb-section text-surface"
        >
            <Crown className="text-card-linen" />
            <div className="page-width">
                <SectionHeading>{withdrawalForm.heading}</SectionHeading>
                <div className="mt-8 grid max-w-[70ch] gap-3 font-normal md:mt-12">
                    {withdrawalForm.lines.map((line) => (
                        <p key={line}>{line}</p>
                    ))}
                    {withdrawalForm.fields.map((label) => (
                        <p key={label} className="flex max-w-lg items-baseline gap-2">
                            {label}
                            <span className="grow border-b-2 border-dotted border-current" />
                        </p>
                    ))}
                </div>
                <ArrowLink href={withdrawalFormHref} download className="mt-12 w-60">
                    {withdrawalForm.download}
                </ArrowLink>
            </div>
        </Section>
    )
}
