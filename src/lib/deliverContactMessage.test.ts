import { env } from 'cloudflare:workers'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { deliverContactMessage } from './deliverContactMessage.ts'

const send = vi.mocked(env.EMAIL.send)
const limit = vi.mocked(env.CONTACT_RATE_LIMIT.limit)

const message = {
    name: 'Anna Nowak',
    email: 'anna@example.com',
    phone: '',
    message: 'Dzień dobry',
    isSpam: false,
}

beforeEach(() => {
    send.mockReset()
    limit.mockReset().mockResolvedValue({ success: true })
})

afterEach(() => {
    vi.restoreAllMocks()
})

it('sends the message to the studio', async () => {
    await deliverContactMessage(message, '192.0.2.1')

    expect(limit).toHaveBeenCalledWith({ key: '192.0.2.1' })
    expect(send).toHaveBeenCalledOnce()
    expect(send.mock.calls[0][0].subject).toBe('Wiadomość ze strony: Anna Nowak')
})

it('still delivers a suspected spam message, marked in the subject', async () => {
    await deliverContactMessage({ ...message, isSpam: true }, '192.0.2.1')

    expect(send.mock.calls[0][0].subject).toBe('[Spam?] Wiadomość ze strony: Anna Nowak')
})

it('sends nothing once a visitor is over the limit', async () => {
    limit.mockResolvedValue({ success: false })

    await expect(deliverContactMessage(message, '192.0.2.1')).rejects.toThrow('Too many messages')
    expect(send).not.toHaveBeenCalled()
})

it('logs why an email was not sent, without the details of the visitor', async () => {
    const log = vi.spyOn(console, 'error').mockReturnValue()
    const error = Object.assign(new Error('Bad address: anna@example.com'), {
        code: 'E_VALIDATION_ERROR',
    })
    send.mockRejectedValue(error)

    await expect(deliverContactMessage(message, '192.0.2.1')).rejects.toBe(error)
    expect(log).toHaveBeenCalledExactlyOnceWith('Contact email not sent:', 'E_VALIDATION_ERROR')
})
