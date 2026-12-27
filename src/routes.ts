import { index, rootRoute, route } from '@tanstack/virtual-file-routes'

export const routes = rootRoute('__root.tsx', [
    index('index.tsx'),
    route('/cennik', 'prices.tsx'),
    route('/kontakt', 'contact.tsx'),
    route('/hirudoterapia', 'hirudotherapy.tsx'),
    route('/pielegnacja', 'skincare.tsx'),
    route('/presoterapia', 'pressotherapy.tsx'),
    route('/regulamin', 'terms.tsx'),
    route('/terapia-wisceralna', 'visceral-therapy.tsx'),
    route('/voucher', 'voucher.tsx'),
    route('/voucher/regulamin', 'voucher-terms.tsx'),
])
