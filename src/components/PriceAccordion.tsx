import type { PriceCategory } from '../data/prices.ts'
import { keepShortWords } from '../lib/keepShortWords.ts'
import Accordion from './Accordion.tsx'
import PriceList from './PriceList.tsx'

export default function PriceAccordion({ name, note, items }: PriceCategory) {
    return (
        <Accordion group="cennik" title={name}>
            {note && <p className="text-foreground-muted">{keepShortWords(note)}</p>}
            <PriceList items={items} compact className={note ? 'mt-4' : undefined} />
        </Accordion>
    )
}
