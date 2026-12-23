import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import ContactPage from '../pages/ContactPage.tsx'

export const Route = createFileRoute('/kontakt')({
    head: pageHead(texts.contactForm),
    component: ContactPage,
})
