import { keepShortWords } from '../lib/keepShortWords.ts'

export type PriceItem = { name: string; price: string; description?: string }

type Props = { items: PriceItem[]; compact?: boolean; className?: string }

export default function PriceList({ items, compact = false, className }: Props) {
    const row = compact ? 'gap-y-1 py-2' : 'gap-y-1.5 py-5'
    const text = compact ? 'text-lg/snug' : 'text-2xl/tight'

    return (
        <dl className={className}>
            {items.map((item) => (
                <div key={item.name} className={`grid grid-cols-[1fr_auto] gap-x-6 ${row}`}>
                    <dt className={`font-display text-pretty ${text}`}>
                        {keepShortWords(item.name)}
                    </dt>
                    <dd className={`font-display whitespace-nowrap lining-nums ${text}`}>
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
    )
}
