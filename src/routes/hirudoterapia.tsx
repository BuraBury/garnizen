import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import HirudotherapyPage from '../pages/HirudotherapyPage.tsx'

export const Route = createFileRoute('/hirudoterapia')({
    head: pageHead(texts.hirudotherapy),
    component: HirudotherapyPage,
})
