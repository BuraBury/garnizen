import { marsalaField } from '../data/glows.ts'
import { stillGradient } from '../lib/stillGradient.ts'

const background = stillGradient(marsalaField)

export default function PhotoPlaceholder({ className }: { className: string }) {
    return <div aria-hidden="true" className={className} style={{ background }} />
}
