type Props = { href: string; children: string }

export default function TextLink({ href, children }: Props) {
    return (
        <a
            href={href}
            className="self-start text-sm font-normal underline underline-offset-4 transition-colors duration-300 hover:text-accent"
        >
            {children}
        </a>
    )
}
