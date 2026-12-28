import Icon from './Icon.tsx'

export default function PhoneIcon({ className }: { className: string }) {
    return (
        <Icon stroke="none" fill="currentColor" className={className}>
            <path d="M6.6 2.6 3.9 4.1C2.9 4.7 2.5 5.9 2.7 7c1.2 7.2 7.1 13.1 14.3 14.3 1.1.2 2.3-.2 2.9-1.2l1.5-2.7c.4-.7.2-1.5-.5-1.9l-3.7-2.2c-.6-.4-1.4-.2-1.8.3l-1.5 1.8c-2.4-1.2-4.2-3.1-5.4-5.4l1.8-1.5c.6-.4.7-1.2.3-1.8L8.5 3.1c-.4-.7-1.2-.9-1.9-.5Z" />
        </Icon>
    )
}
