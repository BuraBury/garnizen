import { RouterProvider } from '@tanstack/react-router'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { getRouter } from './router.tsx'

async function renderAt(path: string) {
    history.replaceState(null, '', path)
    const router = getRouter()
    await router.load()
    render(<RouterProvider router={router} />, { container: document })
}

afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
})

it('leaves the scroll position to the browser when a page loads', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockReturnValue()
    await renderAt('/')

    expect(scrollTo).not.toHaveBeenCalled()
    expect(history.scrollRestoration).not.toBe('manual')
})

it('leaves the scroll position to the browser when the back button restores a page', async () => {
    await renderAt('/')
    dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))

    expect(history.scrollRestoration).toBe('auto')
})

it('opens the home page with the logo and the treatments, without the price list', async () => {
    await renderAt('/')

    expect(screen.getByRole('heading', { name: 'Garnizen — Justyna Połoczańska' })).toBeVisible()
    expect(screen.getByRole('region', { name: 'Zabiegi' })).toHaveAttribute('id', 'zabiegi')
    expect(screen.queryByRole('region', { name: 'Cennik' })).not.toBeInTheDocument()
})

it.each([
    ['Pielęgnacja', '/pielegnacja'],
    ['Hirudoterapia', '/hirudoterapia'],
    ['Terapia wisceralna', '/terapia-wisceralna'],
    ['Presoterapia', '/presoterapia'],
])('leads from the %s card to its page', async (name, href) => {
    await renderAt('/')
    const card = screen.getByRole('heading', { name }).closest('li')!

    expect(within(card).getByRole('link', { name: 'Więcej o zabiegu' })).toHaveAttribute(
        'href',
        href,
    )
})

it('explains the first visit before the treatment cards', async () => {
    await renderAt('/')
    const visit = screen.getByRole('region', { name: 'Pierwsza wizyta' })

    expect(within(visit).getAllByRole('listitem')).toHaveLength(3)
    expect(within(visit).getByRole('link', { name: 'Sprawdź cennik' })).toHaveAttribute(
        'href',
        '/cennik',
    )
    expect(visit.nextElementSibling).toContainElement(
        screen.getByRole('heading', { name: 'Pielęgnacja' }),
    )
})

it('opens the skincare page with its treatments by brand and contraindications', async () => {
    await renderAt('/pielegnacja')

    expect(screen.getByRole('heading', { level: 1, name: 'Pielęgnacja' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Sprawdź cennik' })).toHaveAttribute('href', '/cennik')
    const treatments = screen.getByRole('region', { name: 'Zabiegi pielęgnacyjne' })
    expect(within(treatments).getByRole('region', { name: 'Medik8' })).toHaveTextContent(
        'Platinium',
    )
    const accordions = within(treatments).getAllByRole('group')
    expect(accordions).toHaveLength(4)
    for (const accordion of accordions) expect(accordion).toHaveAttribute('name', 'skincare')
    const contents = within(treatments).getByRole('navigation', { name: 'Marki' })
    expect(within(contents).getByRole('link', { name: 'Medik8' })).toHaveAttribute(
        'href',
        '#medik8',
    )
    expect(screen.getByRole('region', { name: 'Przeciwwskazania' })).toBeVisible()
    expect(screen.queryByRole('region', { name: 'Wskazania' })).not.toBeInTheDocument()
})

it('opens the hirudotherapy page', async () => {
    await renderAt('/hirudoterapia')

    expect(screen.getByRole('heading', { level: 1, name: 'Hirudoterapia' })).toBeVisible()
})

it('gathers the hirudotherapy visit information under one table of contents', async () => {
    await renderAt('/hirudoterapia')
    const goodToKnow = screen.getByRole('region', { name: 'Warto wiedzieć' })
    const contents = within(goodToKnow).getByRole('navigation', { name: 'Tematy' })
    const topics = within(contents).getAllByRole('link')

    expect(topics.map((topic) => topic.textContent)).toEqual([
        'O zabiegu',
        'Wskazania',
        'Przeciwwskazania',
        'Przed spotkaniem',
        'Po spotkaniu',
    ])
    for (const topic of topics) {
        const list = within(goodToKnow).getByRole('region', { name: topic.textContent })
        expect(topic).toHaveAttribute('href', `#${list.id}`)
    }
    const aftercare = within(goodToKnow).getByRole('region', { name: 'Po spotkaniu' })
    expect(within(aftercare).getAllByRole('listitem')).toHaveLength(14)
})

it.each([
    ['/pielegnacja', ['O zabiegu', 'Przeciwwskazania', 'Przed spotkaniem']],
    ['/terapia-wisceralna', ['O zabiegu', 'Wskazania', 'Przeciwwskazania', 'Przed spotkaniem']],
    ['/presoterapia', ['O zabiegu', 'Przed spotkaniem']],
])('lists the visit information of %s in its contents', async (path, topics) => {
    await renderAt(path)
    const contents = screen.getByRole('navigation', { name: 'Tematy' })

    expect(
        within(contents)
            .getAllByRole('link')
            .map((link) => link.textContent),
    ).toEqual(topics)
})

it.each(['/pielegnacja', '/hirudoterapia', '/terapia-wisceralna', '/presoterapia'])(
    'puts the visit information right after the opening of %s',
    async (path) => {
        await renderAt(path)

        expect(screen.getByRole('main').children[1]).toBe(
            screen.getByRole('region', { name: 'Warto wiedzieć' }),
        )
    },
)

it.each(['/pielegnacja', '/hirudoterapia', '/terapia-wisceralna', '/presoterapia'])(
    'ends %s with a booking link in place of the contact section',
    async (path) => {
        await renderAt(path)

        const ending = screen.getByRole('main').lastElementChild as HTMLElement
        expect(within(ending).getByRole('link', { name: 'Zarezerwuj rytuał' })).toHaveAttribute(
            'href',
            '/kontakt',
        )
        expect(screen.queryByRole('region', { name: 'Kontakt' })).not.toBeInTheDocument()
    },
)

it.each(['/pielegnacja', '/hirudoterapia', '/terapia-wisceralna', '/presoterapia'])(
    'starts with every collapsible row of %s closed',
    async (path) => {
        await renderAt(path)

        expect(document.querySelectorAll('details')).not.toHaveLength(0)
        expect(document.querySelectorAll('details[open]')).toHaveLength(0)
    },
)

it.each([
    ['/terapia-wisceralna', /^Nagły, silny ból brzucha/],
    ['/presoterapia', /^Nagły jednostronny obrzęk/],
])('keeps the urgent note of %s outside the collapsible rows', async (path, note) => {
    await renderAt(path)

    const notes = screen.getAllByText(note)
    expect(notes).toHaveLength(2)
    for (const element of notes) expect(element.closest('details')).toBeNull()
})

it('opens the hirudotherapy row that a link leads to', async () => {
    await renderAt('/hirudoterapia#po-zabiegu')

    expect(document.getElementById('po-zabiegu-mobile')).toHaveAttribute('open')
})

it('opens the visceral therapy page with its price and details', async () => {
    await renderAt('/terapia-wisceralna')

    expect(screen.getByRole('heading', { level: 1, name: 'Terapia wisceralna' })).toBeVisible()
    expect(screen.getByText('360 zł')).toBeVisible()
    expect(screen.getByRole('region', { name: 'Jak działa terapia?' })).toBeVisible()
    expect(screen.getByRole('region', { name: 'Przeciwwskazania' })).toBeVisible()
})

it.each([
    ['/pielegnacja', 6],
    ['/hirudoterapia', 6],
    ['/terapia-wisceralna', 4],
])('tells how to prepare for the visit on %s', async (path, tips) => {
    await renderAt(path)

    const preparation = screen.getByRole('region', { name: 'Przed spotkaniem' })
    expect(within(preparation).getAllByRole('listitem')).toHaveLength(tips)
})

it('opens the pressotherapy page with the preparation tips', async () => {
    await renderAt('/presoterapia')

    expect(screen.getByRole('heading', { level: 1, name: 'Presoterapia' })).toBeVisible()
    const preparation = screen.getByRole('region', { name: 'Przed spotkaniem' })
    expect(within(preparation).getAllByRole('listitem')).toHaveLength(5)
    expect(preparation).toHaveTextContent('wymaga pilnej oceny lekarskiej')
})

it('explains booking, the entrance and pickup right before the contact teaser', async () => {
    await renderAt('/')
    const beforeWeMeet = screen.getByRole('region', { name: 'Zanim się zobaczymy' })

    expect(
        within(beforeWeMeet)
            .getAllByRole('term')
            .map((term) => term.textContent),
    ).toEqual(['Umów termin', 'Jak wejść', 'Odbiór kosmetyków'])
    expect(beforeWeMeet.nextElementSibling).toBe(
        screen.getByRole('region', { name: 'Porozmawiajmy' }),
    )
})

it('opens the price list with its categories and the contact section', async () => {
    await renderAt('/cennik')

    expect(screen.getByRole('heading', { level: 1, name: 'Cennik' })).toBeVisible()
    const categories = screen.getByRole('navigation', { name: 'Kategorie zabiegów' })
    expect(within(categories).getAllByRole('link')).toHaveLength(9)
    expect(screen.getByRole('region', { name: 'Kontakt' })).toHaveAttribute('id', 'kontakt')
})

it('leads from the voucher sticker in the price list to the voucher page', async () => {
    await renderAt('/cennik')
    const prices = screen.getByRole('region', { name: 'Cennik' })

    expect(within(prices).getByRole('link', { name: 'Podaruj voucher' })).toHaveAttribute(
        'href',
        '/voucher',
    )
})

it('opens the voucher page with links to its terms and to the form, and the contact section', async () => {
    await renderAt('/voucher')

    expect(screen.getByRole('heading', { level: 1, name: 'Voucher' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Podaruj voucher' })).toHaveAttribute(
        'href',
        '/kontakt',
    )
    const voucher = screen.getByRole('region', { name: 'Voucher' })
    expect(within(voucher).getByRole('link', { name: 'Regulamin' })).toHaveAttribute(
        'href',
        '/regulamin#paragraf-9',
    )
    expect(screen.getByRole('region', { name: 'Kontakt' })).toHaveAttribute('id', 'kontakt')
})

it('opens the voucher terms in the collapsible list when a link leads to them', async () => {
    await renderAt('/regulamin#paragraf-9')

    const open = document.querySelectorAll('details[open]')
    expect(open).toHaveLength(1)
    expect(open[0]).toHaveTextContent('§ 9. Vouchery')
})

it('lists every voucher rule in its section of the terms of service', async () => {
    await renderAt('/regulamin')

    const vouchers = document.querySelector('#paragraf-9')!
    expect(vouchers).toHaveTextContent('§ 9. Vouchery')
    expect(vouchers.querySelectorAll('ol > li')).toHaveLength(18)
})

it('leads from the contact section to the terms of service', async () => {
    await renderAt('/')
    const contact = screen.getByRole('region', { name: 'Kontakt' })

    expect(within(contact).getByRole('link', { name: 'Regulamin' })).toHaveAttribute(
        'href',
        '/regulamin',
    )
})

it('opens the terms of service with every section, the withdrawal form and the contact section', async () => {
    await renderAt('/regulamin')

    expect(
        screen.getByRole('heading', { level: 1, name: 'Regulamin korzystania z usług Garnizen' }),
    ).toBeVisible()
    expect(screen.getAllByRole('heading', { level: 2, name: /^§/ })).toHaveLength(14)
    expect(
        screen.getByRole('heading', { name: 'Wzór oświadczenia o odstąpieniu od umowy' }),
    ).toBeVisible()
    expect(screen.getByRole('link', { name: 'Pobierz wzór (Word)' })).toHaveAttribute(
        'href',
        '/wzor-odstapienia-od-umowy.docx',
    )
    expect(screen.getByRole('region', { name: 'Kontakt' })).toHaveAttribute('id', 'kontakt')
})

it('leads from the right of withdrawal to the form at the end of the terms', async () => {
    await renderAt('/regulamin')
    const withdrawal = document.querySelector<HTMLElement>('#paragraf-10')!
    const link = within(withdrawal).getByRole('link', { name: 'Oświadczenie' })

    const form = document.querySelector<HTMLElement>(link.getAttribute('href')!)!
    expect(
        within(form).getByRole('heading', { name: 'Wzór oświadczenia o odstąpieniu od umowy' }),
    ).toBeVisible()
})

it('lists every topic of the terms of service with a link to its section', async () => {
    await renderAt('/regulamin')
    const contents = screen.getByRole('navigation', { name: 'Punkty regulaminu' })
    const topics = within(contents).getAllByRole('link')

    expect(topics).toHaveLength(14)
    for (const topic of topics) {
        const section = document.querySelector<HTMLElement>(topic.getAttribute('href')!)!
        expect(within(section).getByRole('heading', { name: topic.textContent })).toBeVisible()
    }
})

it('leads every contact link on the home page to the teaser', async () => {
    await renderAt('/')

    for (const link of screen.getAllByRole('link', { name: 'Kontakt' })) {
        expect(link).toHaveAttribute('href', '/#porozmawiajmy')
    }
})

it.each(['/', '/hirudoterapia'])(
    'leads every booking link on %s to the contact form',
    async (path) => {
        await renderAt(path)

        for (const link of screen.getAllByRole('link', { name: 'Zarezerwuj rytuał' })) {
            expect(link).toHaveAttribute('href', '/kontakt')
        }
    },
)

it('shows the home page only once it is fully read, so links to a section skip the hero', async () => {
    await renderAt('/')

    const awaited = document.querySelector('link[rel="expect"][blocking="render"]')
    expect(awaited).toBeInTheDocument()
    expect(document.querySelector(awaited!.getAttribute('href')!)).toBeNull()
})

it('scrolls smoothly for a click on a section link only', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    const page = document.documentElement
    await renderAt('/')

    fireEvent.click(screen.getByRole('main'))
    expect(page).not.toHaveClass('motion-safe:scroll-smooth')

    fireEvent.click(screen.getAllByRole('link', { name: 'Zabiegi' })[0]!)
    expect(page).toHaveClass('motion-safe:scroll-smooth')

    vi.runAllTimers()
    expect(page).not.toHaveClass('motion-safe:scroll-smooth')
})

it('scrolls smoothly for the second of two quick clicks too', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    await renderAt('/')
    const [link] = screen.getAllByRole('link', { name: 'Zabiegi' })

    fireEvent.click(link!)
    vi.advanceTimersByTime(90)
    fireEvent.click(link!)
    vi.advanceTimersByTime(90)

    expect(document.documentElement).toHaveClass('motion-safe:scroll-smooth')
    vi.runAllTimers()
})

it('has a section on the home page for every section link in the menu', async () => {
    await renderAt('/')
    const [menu] = screen.getAllByRole('navigation', { name: 'Menu' })

    for (const link of within(menu!).getAllByRole('link')) {
        const { pathname, hash } = new URL((link as HTMLAnchorElement).href)
        if (pathname === '/') expect(document.getElementById(hash.slice(1))).toBeInTheDocument()
    }
})

it('leads from the teaser above the contact section to the contact form', async () => {
    await renderAt('/')
    const teaser = screen.getByRole('region', { name: 'Porozmawiajmy' })

    expect(teaser.nextElementSibling).toHaveAttribute('id', 'kontakt')
    expect(within(teaser).getByRole('link', { name: 'Napisz' })).toHaveAttribute('href', '/kontakt')
})

it('opens the contact page with the form and the contact section, without the teaser', async () => {
    await renderAt('/kontakt')

    expect(screen.getByRole('heading', { level: 1, name: 'Napisz do mnie' })).toBeVisible()
    expect(screen.getByRole('region', { name: 'Kontakt' })).toHaveAttribute('id', 'kontakt')
    expect(screen.queryByRole('region', { name: 'Porozmawiajmy' })).not.toBeInTheDocument()
})

it.each(['/', '/voucher'])('shares %s with the logo on the plum link preview', async (path) => {
    await renderAt(path)
    const content = (property: string) =>
        document.querySelector(`meta[property="${property}"]`)?.getAttribute('content')

    expect(content('og:image')).toBe('https://garnizen.com/link-preview.jpg')
    expect(content('og:image:width')).toBe('1200')
    expect(content('og:image:height')).toBe('630')
    expect(content('og:image:alt')).toBe('Garnizen — Justyna Połoczańska')
})

it('leads from an unknown address back to the home page', async () => {
    await renderAt('/nie-istnieje')

    expect(screen.getByRole('heading', { name: 'Nie ma takiej strony' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Strona główna' })).toHaveAttribute('href', '/')
})
