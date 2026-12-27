import type { GlowField } from '../data/glows.ts'
import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'
import ArrowLink from './ArrowLink.tsx'
import GrainGradient from './GrainGradient.tsx'
import NumberBadge from './NumberBadge.tsx'
import PhotoPlaceholder from './PhotoPlaceholder.tsx'

type Props = {
    number: number
    name: string
    description: string
    href: string
    look: string
    field?: GlowField
}

export default function TreatmentCard({ number, name, description, href, look, field }: Props) {
    return (
        <li
            className={`relative isolate flex min-h-136 px-gutter py-8 md:py-14 [@media(min-height:40rem)]:sticky [@media(min-height:40rem)]:top-header ${look}`}
        >
            {field && <GrainGradient field={field} />}
            <div className="page-width flex flex-col gap-6 md:flex-row md:justify-between md:gap-16">
                <div className="flex flex-col md:max-w-md lg:max-w-xl">
                    <NumberBadge number={number} className="size-12 text-xl" />
                    <h3 className="mt-5 font-display text-4xl text-balance md:text-5xl">{name}</h3>
                    <p className="mt-5 font-normal text-pretty md:mt-8 lg:text-[1.375rem]/normal">
                        {keepShortWords(description)}
                    </p>
                    <ArrowLink href={href} className="mt-7 w-60 md:mt-auto">
                        {texts.treatments.more}
                    </ArrowLink>
                </div>
                <PhotoPlaceholder className="min-h-40 grow md:aspect-square md:max-w-108 md:basis-2/5 md:grow-0 md:self-start" />
            </div>
        </li>
    )
}
