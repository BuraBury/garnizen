import { createFileRoute } from '@tanstack/react-router'
import terms from '../data/voucherTerms.json'
import { pageHead } from '../lib/pageHead.ts'
import VoucherTermsPage from '../pages/VoucherTermsPage.tsx'

export const Route = createFileRoute('/voucher/regulamin')({
    head: pageHead(terms),
    component: VoucherTermsPage,
})
