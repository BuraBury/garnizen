import wordmark from '../assets/wordmark-gold.webp'

export default function GoldWordmark({ alt, className }: { alt: string; className: string }) {
    return (
        <img
            src={wordmark}
            alt={alt}
            width={1640}
            height={423}
            className={`h-auto w-full ${className}`}
        />
    )
}
