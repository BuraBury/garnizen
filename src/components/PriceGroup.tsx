import { keepShortWords } from '../lib/keepShortWords.ts'
import PriceList, { type PriceItem } from './PriceList.tsx'

export type Group = { id: string; name: string; note?: string; items: PriceItem[] }

export default function PriceGroup({ id, name, note, items }: Group) {
    return (
        <section id={id} aria-labelledby={`${id}-name`} className="scroll-mt-10">
            <h3
                id={`${id}-name`}
                className="text-button font-normal text-accent tracking-[0.2em] text-balance uppercase"
            >
                {name}
            </h3>
            {note && <p className="mt-2 text-foreground-muted">{keepShortWords(note)}</p>}
            <PriceList
                items={items}
                className="mt-4 divide-y divide-hairline border-y border-hairline"
            />
        </section>
    )
}
