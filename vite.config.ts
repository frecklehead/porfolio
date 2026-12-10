// deploy trigger
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { origin, pages, pageSchema } from './src/seo.ts'

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'portfolio-page-metadata',
    transformIndexHtml(html, context) {
      const path = context.filename.endsWith('/my-art.html') ? '/my-art' : '/'
      const page = pages[path]
      return html.replace('<!-- page-metadata -->', [
        '<title>' + escapeHtml(page.title) + '</title>',
        '<meta name="description" content="' + escapeHtml(page.description) + '" />',
        '<link rel="canonical" href="' + origin + path + '" />',
        '<script type="application/ld+json" id="page-schema">' + JSON.stringify(pageSchema(path)).replace(/</g, '\\u003c') + '</script>',
      ].join('\n    '))
    },
  }],
  build: { rollupOptions: { input: ['index.html', 'my-art.html'] } },
})
