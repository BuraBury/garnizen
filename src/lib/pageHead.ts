type PageText = { title: string; description: string }

export const pageHead =
    ({ title, description }: PageText) =>
    () => ({
        meta: [
            { title },
            { name: 'description', content: description },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
        ],
    })
