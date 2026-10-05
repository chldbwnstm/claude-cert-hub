// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://chldbwnstm.github.io',
  base: '/claude-cert-hub',
  trailingSlash: 'always',
  integrations: [sitemap()],
})
