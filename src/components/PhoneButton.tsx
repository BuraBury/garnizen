import { phoneHref } from '../data/links.ts'
import texts from '../data/texts.json'
import PhoneIcon from './icons/PhoneIcon.tsx'

export default function PhoneButton() {
    return (
        <a href={phoneHref} className="phone-button font-display">
            <PhoneIcon className="size-5 text-gold" />
            <span className="sr-only">{texts.hero.call}</span>
            <span className="gold-text">{texts.contact.phone.value}</span>
        </a>
    )
}
