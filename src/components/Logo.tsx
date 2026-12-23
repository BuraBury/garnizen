import wordmark from '../assets/wordmark.webp'
import texts from '../data/texts.json'

export default function Logo() {
    return (
        <h1 className="w-[min(100%,90svh,clamp(18.75rem,46vw,44rem))]">
            <a href="#o-gabinecie" data-plays-arch className="block">
                <img
                    src={wordmark}
                    alt={texts.brand.full}
                    width={1640}
                    height={387}
                    className="h-auto w-full"
                />
            </a>
        </h1>
    )
}
