import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import pkg from './package.json' with { type: 'json' }
import { routes } from './src/routes.ts'

const hideTextUntilFontLoads = {
    name: 'font-display-block',
    enforce: 'pre' as const,
    transform: (code: string, id: string) =>
        id.includes('@fontsource')
            ? { code: code.replaceAll('font-display: swap', 'font-display: block'), map: null }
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
                crawlLinks: false,
            },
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
        alias: { 'cloudflare:workers': '/src/test/cloudflareWorkers.ts' },
    },
}))
