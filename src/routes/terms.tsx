import { createFileRoute } from '@tanstack/react-router'
import terms from '../data/terms.json'
import { pageHead } from '../lib/pageHead.ts'
import TermsPage from '../pages/TermsPage.tsx'

export const Route = createFileRoute('/regulamin')({
    head: pageHead(terms),
    component: TermsPage,
})
