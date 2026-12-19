import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { index, rootRoute } from '@tanstack/virtual-file-routes'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import pkg from './package.json' with { type: 'json' }

const routes = rootRoute('__root.tsx', [index('home.tsx')])

const prerenderedPaths = ['/']

const hideTextUntilFontLoads = {
    name: 'font-display-block',
    enforce: 'pre' as const,
    transform: (code: string, id: string) =>
        id.includes('@fontsource')
            ? code.replaceAll('font-display: swap', 'font-display: block')
            : null,
}

export default defineConfig(({ mode }) => ({
    plugins: [
        mode !== 'test' && cloudflare({ viteEnvironment: { name: 'ssr' } }),
        tanstackStart({
            router: { virtualRouteConfig: routes },
            server: { build: { inlineCss: true } },
            prerender: {
                enabled: true,
                autoSubfolderIndex: false,
                autoStaticPathsDiscovery: false,
                crawlLinks: false,
            },
            pages: prerenderedPaths.map((path) => ({ path })),
        }),
        react(),
        tailwindcss(),
        hideTextUntilFontLoads,
    ],
    define: {
        'import.meta.env.VITE_VERSION': JSON.stringify(pkg.version),
    },
    test: {
        dir: './src',
        environment: 'jsdom',
        setupFiles: './src/test/setup.ts',
    },
}))
