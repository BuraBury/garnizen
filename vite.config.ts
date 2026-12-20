import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import pkg from './package.json' with { type: 'json' }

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
    },
}))
