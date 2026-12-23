export default {
    async fetch(request, env) {
        const asset = await env.ASSETS.fetch(request)
        const isFile = /\.[a-z0-9]+$/i.test(new URL(request.url).pathname)
        if (isFile && (asset.ok || asset.status === 304)) return asset

        const page = await env.ASSETS.fetch(new URL('/', request.url))
        return new Response(page.body, {
            status: 503,
            headers: {
                'Content-Type': 'text/html; charset=utf-8',
                'Retry-After': '86400',
                'Cache-Control': 'no-store',
            },
        })
    },
}
