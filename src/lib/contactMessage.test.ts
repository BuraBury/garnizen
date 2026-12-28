import { expect, it } from 'vitest'
import { findErrors, maxLengths, parseContactMessage, toEmail } from './contactMessage.ts'

const filledIn = {
    name: 'Anna Nowak',
    email: 'anna@example.com',
    phone: '600 700 800',
    message: 'Dzień dobry,\nczy są wolne terminy?',
    topic: '',
}

function formData(changes: Partial<typeof filledIn> = {}) {
    const data = new FormData()
    for (const [name, value] of Object.entries({ ...filledIn, ...changes })) data.set(name, value)
    return data
}

it('writes an email that the studio can answer directly', () => {
    const email = toEmail(parseContactMessage(formData()))

    expect(email.to).toBe('garnizengdansk@gmail.com')
    expect(email.replyTo).toEqual({ email: 'anna@example.com', name: 'Anna Nowak' })
    expect(email.subject).toBe('Wiadomość ze strony: Anna Nowak')
    expect(email.text).toBe(
        [
            'Imię i nazwisko: Anna Nowak',
            'E-mail: anna@example.com',
            'Telefon: 600 700 800',
            '',
            'Dzień dobry,',
            'czy są wolne terminy?',
        ].join('\n'),
    )
})

it('leaves the phone number out of the email when there is none', () => {
    expect(toEmail(parseContactMessage(formData({ phone: '' }))).text).not.toContain('Telefon')
})

it('keeps line breaks in the name out of the subject', () => {
    const { name } = parseContactMessage(formData({ name: 'Anna\r\nBcc: x@example.com' }))

    expect(name).toBe('Anna Bcc: x@example.com')
})

it.each([
    ['no name', { name: ' ' }],
    ['no message', { message: '' }],
    ['no email', { email: '' }],
    ['an email without @', { email: 'anna' }],
    ['an email without a full domain', { email: 'anna@example' }],
    ['an email with Polish letters', { email: 'paweł@poczta.pl' }],
    ['an email with a comma after it', { email: 'anna@poczta.pl,' }],
    ['an email in angle brackets', { email: '<anna@poczta.pl>' }],
    ['an email with two dots in a row', { email: 'anna@poczta..pl' }],
    ['a message that is too long', { message: 'a'.repeat(maxLengths.message + 1) }],
])('refuses %s', (_, changes) => {
    expect(() => parseContactMessage(formData(changes))).toThrow()
})

it.each(['anna.nowak+spa@poczta.com.pl', 'a_n-1@x-y.pl', "o'neil@example.com"])(
    'accepts %s',
    (email) => {
        expect(findErrors(formData({ email }))).toEqual({})
    },
)

it('marks a message as spam when a bot fills in the hidden field', () => {
    expect(parseContactMessage(formData()).isSpam).toBe(false)
    expect(parseContactMessage(formData({ topic: 'https://example.com' })).isSpam).toBe(true)
})

it.each([
    [1, 'Skróć wiadomość o 1 znak'],
    [3, 'Skróć wiadomość o 3 znaki'],
    [12, 'Skróć wiadomość o 12 znaków'],
    [35, 'Skróć wiadomość o 35 znaków'],
])('says how much to cut when the message is %i over the limit', (over, error) => {
    const message = 'a'.repeat(maxLengths.message + over)

    expect(findErrors(formData({ message })).message).toBe(error)
})

it('counts a line break as one character', () => {
    const message = `${'a'.repeat(maxLengths.message - 2)}\r\nb`

    expect(findErrors(formData({ message }))).toEqual({})
})
