import { contactHref } from './links.ts'
import texts from './texts.json'

export const sections = [
    { href: '/#o-gabinecie', label: texts.sections.studio },
    { href: '/#o-mnie', label: texts.sections.about },
    { href: '/#wspolpraca', label: texts.sections.collaboration, centered: true },
    { href: '/#zabiegi', label: texts.sections.treatments },
    { href: '/#cennik', label: texts.sections.prices },
    { href: '/voucher', label: texts.voucher.heading },
    { href: contactHref, label: texts.sections.contact },
]
