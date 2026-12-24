import { useHydrated } from '@tanstack/react-router'
import { useLayoutEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from 'react'
import studioRoom from '../assets/studio-room.jpg'
import ArrowLink from '../components/ArrowLink.tsx'
import CharactersLeft from '../components/CharactersLeft.tsx'
import { InputField, RuledTextArea } from '../components/FormField.tsx'
import PostageStamp from '../components/PostageStamp.tsx'
import { contactTeaserHref } from '../data/links.ts'
import texts from '../data/texts.json'
import {
    charactersLeft,
    findErrors,
    maxLengths,
    tooLongError,
    type FieldErrors,
} from '../lib/contactMessage.ts'
import { keepShortWords } from '../lib/keepShortWords.ts'
import { sendContactMessage } from '../lib/sendContactMessage.ts'

const headingId = 'napisz-heading'
const headingStyle = 'font-display leading-none font-medium tracking-[-0.02em] italic'

export default function ContactForm() {
    const [sent, setSent] = useState(false)

    return (
        <section
            id="napisz"
            aria-labelledby={headingId}
            className="bg-surface px-gutter pt-[calc(var(--spacing-header)+1.5rem)] md:pt-[calc(var(--spacing-header)+2.5rem)] pb-section"
        >
            <div data-light className="page-width grid md:min-h-162 bg-porcelain text-surface">
                {sent ? <ThankYou /> : <Postcard onSent={() => setSent(true)} />}
            </div>
        </section>
    )
}

function Postcard({ onSent }: { onSent: () => void }) {
    const { heading, lead, fields, optional, privacy, send, sending } = texts.contactForm
    const hydrated = useHydrated()
    const [status, setStatus] = useState<'idle' | 'sending' | 'failed'>('idle')
    const [errors, setErrors] = useState<FieldErrors>({})
    const [messageLeft, setMessageLeft] = useState(maxLengths.message)

    async function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (status === 'sending') return

        const form = event.currentTarget
        const data = new FormData(form)
        const found = findErrors(data)
        setErrors(found)
        const [firstInvalid] = Object.keys(found)
        if (firstInvalid) {
            form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
            return
        }

        setStatus('sending')
        try {
            await sendContactMessage({ data })
            onSent()
        } catch {
            setStatus('failed')
        }
    }

    function updateErrors({ target }: ChangeEvent<HTMLFormElement>) {
        let error: string | undefined
        if (target.name === 'message') {
            const left = charactersLeft(target.value)
            setMessageLeft(left)
            error = tooLongError(left)
        }
        setErrors((current) => ({ ...current, [target.name]: error }))
    }

    return (
        <form
            noValidate
            onSubmit={submit}
            onChange={updateErrors}
            className="grid gap-x-16 gap-y-8 p-6 md:grid-cols-2 md:p-11"
        >
            <div className="flex flex-col gap-5">
                <h1 id={headingId} className={`${headingStyle} text-[clamp(2.75rem,5.6vw,4.5rem)]`}>
                    {heading}
                </h1>
                <p className="mb-3 text-lg font-normal text-pretty">{keepShortWords(lead)}</p>
                <div className="relative flex grow flex-col">
                    <RuledTextArea
                        label={fields.message}
                        error={errors.message}
                        name="message"
                        required
                    />
                    <CharactersLeft left={messageLeft} />
                </div>
            </div>
            <div className="relative flex flex-col gap-6 before:absolute before:inset-y-0 before:-left-8 before:border-l-[1.5px] before:border-rule max-md:before:hidden">
                <PostageStamp className="mb-2 self-end max-md:hidden" />
                <InputField
                    label={fields.name}
                    error={errors.name}
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={maxLengths.name}
                />
                <InputField
                    label={fields.email}
                    error={errors.email}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={maxLengths.email}
                />
                <InputField
                    label={fields.phone}
                    hint={optional}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={maxLengths.phone}
                />
                <BotTrap />
                <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-5 pt-2">
                    <button
                        type="submit"
                        disabled={!hydrated}
                        aria-disabled={status === 'sending'}
                        className="h-13 cursor-pointer bg-surface px-9 text-button font-normal tracking-[0.28em] text-porcelain uppercase transition-colors duration-600 hover:bg-plum hover:duration-100 disabled:cursor-wait aria-disabled:cursor-wait"
                    >
                        {status === 'sending' ? sending : send}
                    </button>
                    <p className="flex-1 basis-50 text-sm font-normal text-pretty">
                        {keepShortWords(privacy)}
                    </p>
                </div>
                {status === 'failed' && <SendingFailed />}
            </div>
        </form>
    )
}

function BotTrap() {
    return (
        <div aria-hidden="true" className="sr-only">
            <input name="topic" tabIndex={-1} autoComplete="off" />
        </div>
    )
}

function SendingFailed() {
    const phone = texts.contact.phone.value

    return (
        <p role="alert" className="font-normal text-pretty">
            {keepShortWords(texts.contactForm.failed)}{' '}
            <a href={`tel:${phone.replaceAll(' ', '')}`} className="whitespace-nowrap underline">
                {phone}
            </a>
        </p>
    )
}

function ThankYou() {
    const { heading, text, back } = texts.contactForm.sent
    const headingRef = useRef<HTMLHeadingElement>(null)

    useLayoutEffect(() => {
        headingRef.current?.focus({ preventScroll: true })
        headingRef.current?.closest('section')?.scrollIntoView()
    }, [])

    return (
        <div className="grid min-h-73 p-3 motion-safe:animate-page-in md:p-5">
            <div className="relative isolate flex flex-col items-start justify-end gap-4 p-6 text-porcelain md:p-12">
                <img
                    src={studioRoom}
                    alt=""
                    width={1581}
                    height={995}
                    className="absolute inset-0 -z-10 size-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent to-black/80 md:from-30%" />
                <h1
                    id={headingId}
                    ref={headingRef}
                    tabIndex={-1}
                    className={`${headingStyle} text-[clamp(2.75rem,7vw,5.75rem)] outline-none`}
                >
                    {keepShortWords(heading)}
                </h1>
                <p className="text-lg font-normal">{keepShortWords(text)}</p>
                <ArrowLink href={contactTeaserHref} accent className="mt-4 w-60 max-w-full">
                    {back}
                </ArrowLink>
            </div>
        </div>
    )
}
