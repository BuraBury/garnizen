import terms from '../data/terms.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PageLayout from './PageLayout.tsx'

const { heading, effective, intro, sections, withdrawalForm } = terms

export default function TermsPage() {
    return (
        <PageLayout>
            <article className="bg-surface px-gutter pt-header pb-section font-normal">
                <div className="page-width pt-10 md:pt-16">
                    <h1 className="max-w-[20ch] font-display text-display text-balance text-accent">
                        {heading}
                    </h1>
                    <p className="mt-6 italic">{effective}</p>
                    <div className="mt-8 grid max-w-[70ch] gap-10 md:mt-12">
                        {intro.map((paragraph) => (
                            <p key={paragraph} className="text-pretty">
                                {keepShortWords(paragraph)}
                            </p>
                        ))}
                        {sections.map((section) => (
                            <section key={section.heading}>
                                <TermsHeading>{section.heading}</TermsHeading>
                                <ol className="mt-4 grid list-decimal gap-3 pl-6">
                                    {section.items.map((item) => (
                                        <li key={item} className="pl-1 text-pretty">
                                            {keepShortWords(item)}
                                        </li>
                                    ))}
                                </ol>
                            </section>
                        ))}
                        <section className="border-t border-hairline pt-10">
                            <TermsHeading>{withdrawalForm.heading}</TermsHeading>
                            <div className="mt-4 grid gap-3 wrap-anywhere">
                                {withdrawalForm.lines.map((line) => (
                                    <p key={line}>{line}</p>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </article>
        </PageLayout>
    )
}

function TermsHeading({ children }: { children: string }) {
    return <h2 className="font-display text-3xl text-balance lining-nums">{children}</h2>
}
