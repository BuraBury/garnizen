import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import PricesPage from '../pages/PricesPage.tsx'

export const Route = createFileRoute('/cennik')({
    head: pageHead(texts.prices),
    component: PricesPage,
})
