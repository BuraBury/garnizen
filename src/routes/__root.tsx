import '@fontsource-variable/jost'
import jostLatinExt from '@fontsource-variable/jost/files/jost-latin-ext-wght-normal.woff2?url'
import jostLatin from '@fontsource-variable/jost/files/jost-latin-wght-normal.woff2?url'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/500-italic.css'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { heroField } from '../data/glows.ts'
import { siteUrl } from '../data/links.ts'
import texts from '../data/texts.json'
import '../index.css'
import NotFoundPage from '../pages/NotFoundPage.tsx'

const preloadFont = (href: string) => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href,
    crossOrigin: 'anonymous' as const,
})

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: 'UTF-8' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
            { name: 'version', content: import.meta.env.VITE_VERSION },
            { name: 'theme-color', content: heroField.ground },
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: texts.brand.short },
            { property: 'og:locale', content: 'pl_PL' },
            { property: 'og:image', content: `${siteUrl}/link-preview.jpg` },
            { property: 'og:image:type', content: 'image/jpeg' },
            { property: 'og:image:width', content: '1200' },
            { property: 'og:image:height', content: '630' },
            { property: 'og:image:alt', content: texts.brand.full },
            { name: 'twitter:card', content: 'summary_large_image' },
            { title: `${texts.notFound.title} | ${texts.brand.short}` },
        ],
        links: [
            ...[jostLatin, jostLatinExt].map(preloadFont),
            { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon.png' },
            { rel: 'apple-touch-icon', href: '/icon.png' },
        ],
    }),
    shellComponent: Shell,
    notFoundComponent: NotFoundPage,
})

function Shell({ children }: { children: ReactNode }) {
    return (
        <html lang="pl">
            <head>
                <HeadContent />
            </head>
            <body>
                {children}
                <Scripts />
            </body>
        </html>
    )
}
