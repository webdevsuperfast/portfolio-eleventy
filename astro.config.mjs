import dotenv from 'dotenv'
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

dotenv.config()

let wpHostname
try {
  wpHostname = process.env.WP_SITE_URL
    ? new URL(process.env.WP_SITE_URL).hostname
    : undefined
} catch {
  wpHostname = undefined
}

export default defineConfig({
  site: (process.env.SITE_URL || 'https://www.rotsenacob.com').replace(
    /\/+$/,
    ''
  ),
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    responsiveStyles: false,
    domains: wpHostname ? [wpHostname] : [],
    remotePatterns: wpHostname
      ? [
          { protocol: 'https', hostname: wpHostname },
          { protocol: 'http', hostname: wpHostname },
        ]
      : [],
  },
})
