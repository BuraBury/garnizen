import { vi } from 'vitest'

export const env = { EMAIL: { send: vi.fn() }, CONTACT_RATE_LIMIT: { limit: vi.fn() } }
