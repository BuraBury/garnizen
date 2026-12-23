import type { ReactNode } from 'react'
import { contactHref } from '../data/links.ts'
import texts from '../data/texts.json'
import ArrowLink from './ArrowLink.tsx'

type Props = { className?: string; children?: ReactNode }

export default function BookingLink({ className = 'w-60', children = texts.book }: Props) {
    return (
        <ArrowLink href={contactHref} accent className={className}>
            {children}
        </ArrowLink>
    )
}
