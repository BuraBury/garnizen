import { fireEvent, render, screen } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { beforeEach, expect, it, vi } from 'vitest'
import { sendContactMessage } from '../lib/sendContactMessage.ts'
import ContactForm from './ContactForm.tsx'

vi.mock('../lib/sendContactMessage.ts', () => ({ sendContactMessage: vi.fn() }))

const send = vi.mocked(sendContactMessage)

beforeEach(() => {
    send.mockReset()
})

function fillInAndSend() {
    render(<ContactForm />)
    const fill = (label: string, value: string) =>
        fireEvent.change(screen.getByLabelText(label), { target: { value } })
    fill('Wiadomość', 'Czy są wolne terminy?')
    fill('Imię i nazwisko', 'Anna Nowak')
    fill('E-mail', 'anna@example.com')
    fireEvent.click(screen.getByRole('button', { name: 'Wyślij' }))
}

it('cannot be sent before the scripts have loaded', () => {
    document.body.innerHTML = renderToString(<ContactForm />)

    expect(screen.getByRole('button', { name: 'Wyślij' })).toBeDisabled()
    document.body.innerHTML = ''
})

it('sends the message, says thank you and leads back to the teaser', async () => {
    send.mockResolvedValue(undefined)
    fillInAndSend()

    expect(await screen.findByRole('heading', { name: 'Dziękuję za wiadomość' })).toHaveFocus()
    const { data } = send.mock.calls[0][0]
    expect(Object.fromEntries(data)).toEqual({
        message: 'Czy są wolne terminy?',
        name: 'Anna Nowak',
        email: 'anna@example.com',
        phone: '',
        topic: '',
    })

    expect(screen.getByRole('link', { name: 'Powrót' })).toHaveAttribute('href', '/#porozmawiajmy')
})

it('keeps the message and shows the phone number when sending fails', async () => {
    send.mockRejectedValue(new Error('offline'))
    fillInAndSend()

    expect(await screen.findByRole('alert')).toHaveTextContent('+48 797 51 51 05')
    expect(screen.getByLabelText('Wiadomość')).toHaveValue('Czy są wolne terminy?')
    expect(screen.getByRole('button', { name: 'Wyślij' })).toBeEnabled()
})

it('shows what is missing under each label, starting at the first field', () => {
    render(<ContactForm />)
    fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'anna' } })
    fireEvent.click(screen.getByRole('button', { name: 'Wyślij' }))

    const message = screen.getByLabelText('Wiadomość')
    expect(message).toHaveFocus()
    expect(message).toHaveAccessibleDescription('Napisz wiadomość')
    expect(screen.getByLabelText('Imię i nazwisko')).toHaveAccessibleDescription(
        'Podaj imię i nazwisko',
    )
    expect(screen.getByLabelText('E-mail')).toHaveAccessibleDescription(/Sprawdź adres e-mail/)
    expect(send).not.toHaveBeenCalled()

    fireEvent.change(message, { target: { value: 'Dzień dobry' } })

    expect(message).toBeValid()
    expect(screen.queryByText('Napisz wiadomość')).not.toBeInTheDocument()
})

it('counts down near the limit, then says how much to cut', () => {
    render(<ContactForm />)
    const message = screen.getByLabelText('Wiadomość')
    const write = (length: number) =>
        fireEvent.change(message, { target: { value: 'a'.repeat(length) } })

    write(1799)
    expect(screen.queryByText(/Pozostało znaków/)).not.toBeInTheDocument()

    write(1880)
    expect(screen.getByText('Pozostało znaków: 120')).toBeVisible()

    write(2035)
    expect(screen.queryByText(/Pozostało znaków/)).not.toBeInTheDocument()
    expect(message).toHaveAccessibleDescription('Skróć wiadomość o 35 znaków')

    fireEvent.click(screen.getByRole('button', { name: 'Wyślij' }))
    expect(message).toHaveFocus()
    expect(send).not.toHaveBeenCalled()

    write(2000)
    expect(message).toBeValid()
})
