import { contactTeaserHref, pricesHref } from './links.ts'
import texts from './texts.json'

export const sections = [
    { href: '/#o-gabinecie', label: texts.sections.studio },
    { href: '/#o-mnie', label: texts.sections.about },
    { href: '/#wspolpraca', label: texts.sections.collaboration },
    { href: '/#zabiegi', label: texts.sections.treatments },
    { href: pricesHref, label: texts.sections.prices },
    { href: '/voucher', label: texts.voucher.heading },
    { href: contactTeaserHref, label: texts.sections.contact },
]
