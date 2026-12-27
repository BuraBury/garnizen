import { contactFormHref } from '../data/links.ts'
import texts from '../data/texts.json'
import ArrowLink from './ArrowLink.tsx'

export default function BookingLink({ className }: { className: string }) {
    return (
        <ArrowLink href={contactFormHref} accent className={className}>
            {texts.book}
        </ArrowLink>
    )
}
