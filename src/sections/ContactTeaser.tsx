import { useEffect } from 'react'
import { Section } from '../components/Section.tsx'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'

export default function ContactTeaser() {
    const { heading, text, cta } = texts.contactTeaser

    useEffect(() => {
        document.documentElement.classList.add('motion-safe:scroll-smooth')
    }, [])

    return (
        <Section
            id="porozmawiajmy"
            className="bg-surface px-gutter py-8 md:scroll-mt-[max(-3rem,(100svh_-_var(--spacing-header)_-_48.5rem)_/_2)] md:py-16 text-plum"
        >
            <div data-light className="page-width grid md:min-h-162 bg-dusty-pink p-3 md:p-5">
                <div className="flex flex-col items-center justify-center gap-6 border-[1.5px] border-current px-5 py-8 text-center md:gap-8">
                    <h2
                        id="porozmawiajmy-heading"
                        className="font-display text-[clamp(2.75rem,12vw,9rem)] leading-none font-medium tracking-[-0.03em] italic"
                    >
                        {heading}
                    </h2>
                    <p className="max-w-[34ch] text-lg font-normal text-balance">
                        {keepShortWords(text)}
                    </p>
                    <a
                        href="/kontakt"
                        className="flex h-13 items-center bg-plum px-9 text-button font-normal tracking-[0.28em] text-porcelain uppercase transition-colors duration-600 hover:bg-surface hover:duration-100"
                    >
                        {cta}
                    </a>
                </div>
            </div>
        </Section>
    )
}
