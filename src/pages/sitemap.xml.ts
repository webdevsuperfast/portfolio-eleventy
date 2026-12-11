import type { APIRoute } from 'astro'

const siteUrl = (import.meta.env.SITE_URL || 'https://www.rotsenacob.com').replace(
  /\/+$/,
  ''
)

export const GET: APIRoute = () => {
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}/</loc></url>
</urlset>`
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
