import { keepShortWords } from '../lib/keepShortWords.ts'

type PriceItem = { name: string; price: string; description?: string }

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
            <dl className="mt-4 divide-y divide-hairline border-y border-hairline">
                {items.map((item) => (
                    <div
                        key={item.name}
                        className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 py-5"
                    >
                        <dt className="font-display text-xl/tight md:text-2xl/tight text-pretty">
                            {keepShortWords(item.name)}
                        </dt>
                        <dd className="font-display text-xl/tight md:text-2xl/tight whitespace-nowrap lining-nums">
                            {item.price}
                        </dd>
                        {item.description && (
                            <dd className="max-w-[60ch] text-pretty text-foreground-muted max-md:col-span-2">
                                {keepShortWords(item.description)}
                            </dd>
                        )}
                    </div>
                ))}
            </dl>
        </section>
    )
}
