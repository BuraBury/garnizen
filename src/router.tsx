import { createRouter, type RouterHistory } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen.ts'

export const getRouter = (history?: RouterHistory) =>
    createRouter({ routeTree, history, caseSensitive: true, scrollRestoration: true })

declare module '@tanstack/react-router' {
    interface Register {
        router: ReturnType<typeof getRouter>
    }
}
