import type { PriceCategory } from '../data/prices.ts'
import { keepShortWords } from '../lib/keepShortWords.ts'
import PriceList from './PriceList.tsx'

export default function PriceAccordion({ name, note, items }: PriceCategory) {
    return (
        <details name="cennik" className="accordion group border-b border-hairline">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <PlusIcon />
                <span className="font-display text-xl/tight text-pretty lining-nums">
                    {keepShortWords(name)}
                </span>
            </summary>
            <div className="pb-6 pl-8">
                {note && <p className="text-foreground-muted">{keepShortWords(note)}</p>}
                <PriceList items={items} compact className={note ? 'mt-4' : undefined} />
            </div>
        </details>
    )
}

function PlusIcon() {
    return (
        <span aria-hidden="true" className="relative size-4 shrink-0 text-accent">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-500 group-open:rotate-90" />
        </span>
    )
}
