import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import VisceralTherapyPage from '../pages/VisceralTherapyPage.tsx'

const { title, description } = texts.visceralTherapy

export const Route = createFileRoute('/terapia-wisceralna')({
    head: () => ({
        meta: [
            { title },
            { name: 'description', content: description },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
        ],
    }),
    component: VisceralTherapyPage,
})
