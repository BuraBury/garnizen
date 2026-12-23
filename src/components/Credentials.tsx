import texts from '../data/texts.json'
import { keepShortWords } from '../lib/keepShortWords.ts'

export default function Credentials() {
    return (
        <ul className="divide-y divide-hairline border-y border-hairline font-normal">
            {texts.about.who.credentials.map((credential) => (
                <li key={credential} className="py-(--row-padding,0.75rem)">
                    {keepShortWords(credential)}
                </li>
            ))}
        </ul>
    )
}
