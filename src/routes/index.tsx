import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import HomePage from '../pages/HomePage.tsx'

export const Route = createFileRoute('/')({
    head: () => ({
        ...pageHead(texts.home)(),
        // The browser jumps to a section only after reading the whole page. No element has this id, so it shows nothing until then.
        links: [{ rel: 'expect', href: '#whole-page', blocking: 'render' }],
    }),
    component: HomePage,
})
