import { contactFormHref } from '../data/links.ts'
import texts from '../data/texts.json'
import ArrowLink from './ArrowLink.tsx'

type Props = { accent?: boolean; className: string }

export default function BookingLink({ accent = true, className }: Props) {
    return (
        <ArrowLink href={contactFormHref} accent={accent} className={className}>
            {texts.book}
        </ArrowLink>
    )
}
