import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import HirudotherapyPage from '../pages/HirudotherapyPage.tsx'

const { title, description } = texts.hirudotherapy

export const Route = createFileRoute('/hirudoterapia')({
    head: () => ({
        meta: [
            { title },
            { name: 'description', content: description },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
        ],
    }),
    component: HirudotherapyPage,
})
