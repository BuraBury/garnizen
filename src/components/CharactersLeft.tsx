import { useEffect, useState } from 'react'
import texts from '../data/texts.json'
import { tooLongError } from '../lib/contactMessage.ts'

const showFrom = 200
const announceDelay = 1000

export default function CharactersLeft({ left }: { left: number }) {
    const [announced, setAnnounced] = useState('')
    const counter =
        left >= 0 && left <= showFrom ? `${texts.contactForm.charactersLeft} ${left}` : ''
    const notice = tooLongError(left) ?? counter

    useEffect(() => {
        const timer = setTimeout(() => setAnnounced(notice), announceDelay)
        return () => clearTimeout(timer)
    }, [notice])

    return (
        <>
            {counter && (
                <p
                    aria-hidden="true"
                    className="absolute top-full right-0 pt-1 text-sm font-normal tabular-nums"
                >
                    {counter}
                </p>
            )}
            <p role="status" className="sr-only">
                {announced}
            </p>
        </>
    )
}
