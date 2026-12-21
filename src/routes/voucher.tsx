import { createFileRoute } from '@tanstack/react-router'
import texts from '../data/texts.json'
import { pageHead } from '../lib/pageHead.ts'
import VoucherPage from '../pages/VoucherPage.tsx'

export const Route = createFileRoute('/voucher')({
    head: pageHead(texts.voucher),
    component: VoucherPage,
})
