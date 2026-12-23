import { instagramUrl } from '../data/links.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import ArrowLink from './ArrowLink.tsx'
import Cornice from './Cornice.tsx'
import Credentials from './Credentials.tsx'
import PhotoPlaceholder from './PhotoPlaceholder.tsx'

export default function AboutMeIntro({ className }: { className: string }) {
    const { heading, name, lead, details, follow } = texts.about.who

    return (
        <div className={`about-me-intro ${className}`}>
            <div className="relative">
                <PhotoPlaceholder className="absolute inset-0" />
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 right-0 w-[56%] bg-linear-to-l from-[rgb(23_22_21/62%)] to-transparent"
                />
            </div>
            <div className="about-me-panel">
                <Cornice className="about-me-cornice text-copper" />
                <div className="flex max-w-105 flex-col">
                    <p className="text-sm font-normal tracking-[0.32em] text-accent uppercase">
                        {name}
                    </p>
                    <h3 className="about-me-title font-display text-copper">{heading}</h3>
                    <div className="about-me-body">
                        <p className="about-me-lead font-display text-pretty">
                            {keepShortWords(lead)}
                        </p>
                        <p className="about-me-copy text-pretty text-foreground-muted">
                            {keepShortWords(details)}
                        </p>
                        <Credentials />
                        <ArrowLink href={instagramUrl} newTab accent className="mt-1 w-75">
                            {follow}
                        </ArrowLink>
                    </div>
                </div>
            </div>
        </div>
    )
}
