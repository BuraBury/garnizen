declare module 'cloudflare:workers' {
    type Address = { email: string; name: string }
    type Email = { from: Address; to: string; replyTo: Address; subject: string; text: string }

    export const env: {
        EMAIL: { send(email: Email): Promise<{ messageId: string }> }
        CONTACT_RATE_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> }
    }
}
