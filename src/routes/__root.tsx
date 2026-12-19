import '@fontsource-variable/jost'
import jostLatinExt from '@fontsource-variable/jost/files/jost-latin-ext-wght-normal.woff2?url'
import jostLatin from '@fontsource-variable/jost/files/jost-latin-wght-normal.woff2?url'
import '@fontsource/cormorant-garamond/400.css'
import cormorantLatinExt from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-ext-400-normal.woff2?url'
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import i18n from '../i18n'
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
            { name: 'theme-color', content: '#481c1d' },
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: i18n.t('brand') },
            { property: 'og:locale', content: 'pl_PL' },
            { title: `${i18n.t('notFound.title')} | ${i18n.t('brand')}` },
        ],
        links: [
            ...[jostLatin, jostLatinExt, cormorantLatin, cormorantLatinExt].map(preloadFont),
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
