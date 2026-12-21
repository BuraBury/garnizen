import type { PriceCategory } from '../data/prices.ts'
import { keepShortWords } from '../lib/keepShortWords.ts'
import ListGroup from './ListGroup.tsx'
import PriceList from './PriceList.tsx'

export default function PriceGroup({ id, name, note, items }: PriceCategory) {
    return (
        <ListGroup id={id} name={name}>
            {note && <p className="mt-2 text-foreground-muted">{keepShortWords(note)}</p>}
            <PriceList items={items} className="mt-4 divide-y divide-rule border-y border-rule" />
        </ListGroup>
    )
}
