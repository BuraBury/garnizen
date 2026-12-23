import wordmark from '../assets/wordmark.webp'

export default function Wordmark({ alt }: { alt: string }) {
    return <img src={wordmark} alt={alt} width={1640} height={387} className="h-auto w-full" />
}
