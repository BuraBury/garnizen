import { createServerFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'
import { parseContactMessage } from './contactMessage.ts'
import { deliverContactMessage } from './deliverContactMessage.ts'

export const sendContactMessage = createServerFn({ method: 'POST' })
    .validator(parseContactMessage)
    .handler(({ data }) =>
        deliverContactMessage(data, getRequestHeader('cf-connecting-ip') ?? 'unknown'),
    )
