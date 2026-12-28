import { useEffect, type ReactNode } from 'react'
import texts from '../data/texts.json'
import Accordion from './Accordion.tsx'
import ContentsNav from './ContentsNav.tsx'
import SidebarLayout from './SidebarLayout.tsx'

type Props = {
    heading: string
    intro?: ReactNode
    sections: { id: string; name: string; content: ReactNode }[]
}

const accordionId = (id: string) => `${id}-mobile`

// Below md the linked section is hidden, so the browser can't scroll to it.
function openLinkedAccordion() {
    const linked = document.getElementById(accordionId(location.hash.slice(1)))
    if (!(linked instanceof HTMLDetailsElement)) return

    linked.open = true
    linked.scrollIntoView()
}

export default function TermsArticle({ heading, intro, sections }: Props) {
    useEffect(openLinkedAccordion, [])

    return (
        <article className="bg-surface px-gutter pt-header pb-section font-normal">
            <div className="page-width pt-10 pb-8 md:pt-16 md:pb-12">
                <h1 className="max-w-[20ch] font-display text-display text-balance text-accent">
                    {heading}
                </h1>
                {intro}
            </div>
            <SidebarLayout
                sidebarClassName="max-md:hidden"
                sidebar={<ContentsNav label={texts.termsContents} items={sections} />}
            >
                <div className="max-md:hidden">
                    {sections.map(({ id, name, content }) => (
                        <section
                            key={id}
                            id={id}
                            className="border-b border-rule py-6 first:border-t"
                        >
                            <h2 className="font-display text-2xl/tight text-balance lining-nums">
                                {name}
                            </h2>
                            <div className="mt-2 max-w-[70ch] text-pretty">{content}</div>
                        </section>
                    ))}
                </div>
                <div className="md:hidden">
                    {sections.map(({ id, name, content }) => (
                        <Accordion key={id} id={accordionId(id)} name="terms" title={name}>
                            {content}
                        </Accordion>
                    ))}
                </div>
            </SidebarLayout>
        </article>
    )
}
