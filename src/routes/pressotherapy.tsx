import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import PressotherapyPage from '../pages/PressotherapyPage.tsx'

export const Route = createFileRoute('/presoterapia')({
    head: pageHead(texts.pressotherapy),
    component: PressotherapyPage,
})
