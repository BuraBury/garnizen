import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import SkincarePage from '../pages/SkincarePage.tsx'

export const Route = createFileRoute('/pielegnacja')({
    head: pageHead(texts.skincare),
    component: SkincarePage,
})
