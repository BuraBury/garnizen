import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import HomePage from '../pages/HomePage.tsx'

export const Route = createFileRoute('/')({
    head: () => ({
        ...pageHead(texts.home)(),
        // No element has this id, so the page shows only once it is fully read and can open at a section.
        links: [{ rel: 'expect', href: '#whole-page', blocking: 'render' }],
    }),
    component: HomePage,
})
