import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import VisceralTherapyPage from '../pages/VisceralTherapyPage.tsx'

export const Route = createFileRoute('/terapia-wisceralna')({
    head: pageHead(texts.visceralTherapy),
    component: VisceralTherapyPage,
})
