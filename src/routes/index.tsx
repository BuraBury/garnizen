import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import HomePage from '../pages/HomePage.tsx'

const { title, description } = texts.home

export const Route = createFileRoute('/')({
    head: () => ({
        meta: [
            { title },
            { name: 'description', content: description },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
        ],
    }),
    component: HomePage,
})
