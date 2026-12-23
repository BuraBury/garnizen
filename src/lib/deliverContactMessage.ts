import { env } from 'cloudflare:workers'
import { toEmail, type ContactMessage } from './contactMessage.ts'

const errorCode = (error: unknown) =>
    error instanceof Error && 'code' in error ? error.code : 'unknown'

export async function deliverContactMessage(message: ContactMessage, visitorIp: string) {
    const { success } = await env.CONTACT_RATE_LIMIT.limit({ key: visitorIp })
    if (!success) throw new Error('Too many messages')

    try {
        await env.EMAIL.send(toEmail(message))
    } catch (error) {
        // The error's own message can quote the visitor's address, so only its code is logged.
        console.error('Contact email not sent:', errorCode(error))
        throw error
    }
}
