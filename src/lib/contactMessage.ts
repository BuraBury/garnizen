import texts from '../data/texts.json'

export const maxLengths = { name: 100, email: 254, phone: 30, message: 2000 }

type Field = keyof typeof maxLengths

type Fields = Record<Field, string>

export type ContactMessage = Fields & { isSpam: boolean }

export type FieldErrors = Partial<Fields>

const emailPattern =
    /^[\w!#$%&'*+/=?^`{|}~-]+(\.[\w!#$%&'*+/=?^`{|}~-]+)*@([a-z\d]([a-z\d-]*[a-z\d])?\.)+[a-z\d]([a-z\d-]*[a-z\d])$/i

const oneLine = (value: string) => value.replace(/\s+/g, ' ')

const read = (data: FormData, field: string) => String(data.get(field) ?? '').trim()

const readFields = (data: FormData): Fields => ({
    name: oneLine(read(data, 'name')),
    email: read(data, 'email'),
    phone: oneLine(read(data, 'phone')),
    // Browsers count a line break as one character but send it as two.
    message: read(data, 'message').replaceAll('\r\n', '\n'),
})

const pluralRules = new Intl.PluralRules('pl')

export const charactersLeft = (message: string) => maxLengths.message - message.trim().length

export function tooLongError(left: number) {
    if (left >= 0) return undefined
    const { one, few, many } = texts.contactForm.errors.messageTooLong
    const form = { one, few }[pluralRules.select(-left) as string] ?? many
    return form.replace('{count}', String(-left))
}

export function findErrors(data: FormData): FieldErrors {
    const { name, email, message } = readFields(data)
    const { errors } = texts.contactForm
    const messageError = message ? tooLongError(charactersLeft(message)) : errors.message

    return {
        ...(messageError && { message: messageError }),
        ...(!name && { name: errors.name }),
        ...(!emailPattern.test(email) && { email: email ? errors.invalidEmail : errors.email }),
    }
}

export function parseContactMessage(data: FormData): ContactMessage {
    if (!(data instanceof FormData)) throw new Error('Expected form data')

    const fields = readFields(data)
    for (const [field, limit] of Object.entries(maxLengths)) {
        if (fields[field as Field].length > limit) throw new Error(`Field too long: ${field}`)
    }
    if (Object.keys(findErrors(data)).length > 0) throw new Error('Missing or invalid field')

    return { ...fields, isSpam: read(data, 'topic') !== '' }
}

export function toEmail({ name, email, phone, message, isSpam }: ContactMessage) {
    const { fields } = texts.contactForm
    const details = [
        `${fields.name}: ${name}`,
        `${fields.email}: ${email}`,
        phone && `${fields.phone}: ${phone}`,
    ].filter(Boolean)

    return {
        from: { email: 'formularz@garnizen.com', name: texts.brand.short },
        to: texts.contact.email.value,
        replyTo: { email, name },
        subject: `${isSpam ? '[Spam?] ' : ''}Wiadomość ze strony: ${name}`,
        text: `${details.join('\n')}\n\n${message}`,
    }
}
