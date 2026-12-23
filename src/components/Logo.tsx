import texts from '../data/texts.json'
import Wordmark from './Wordmark.tsx'

export default function Logo() {
    return (
        <h1 className="w-logo max-w-full">
            <a href="#o-gabinecie" data-plays-arch className="block">
                <Wordmark alt={texts.brand.full} />
            </a>
        </h1>
    )
}
