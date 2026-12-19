import { createFileRoute } from '@tanstack/react-router'
import i18n from '../i18n'
import HomePage from '../pages/HomePage.tsx'

const title = i18n.t('home.title')
const description = i18n.t('home.description')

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
