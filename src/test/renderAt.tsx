import { createMemoryHistory, RouterProvider } from '@tanstack/react-router'
import { render } from '@testing-library/react'
import { getRouter } from '../router.tsx'

export async function renderAt(path: string) {
    const router = getRouter(createMemoryHistory({ initialEntries: [path] }))
    await router.load()
    return render(<RouterProvider router={router} />, { container: document })
}
