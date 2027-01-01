import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'

const subProjects = [
  { path: '/project/cdsfolding', target: 'http://localhost:5274' },
  { path: '/project/omnikit', target: 'http://localhost:5275' },
]

function trailingSlashRedirectPlugin(): Plugin {
  const redirect = (
    req: { url?: string },
    res: { statusCode: number; setHeader: (name: string, value: string) => void; end: () => void },
    next: () => void,
  ) => {
    const rawUrl = req.url ?? ''
    const [pathname, search] = rawUrl.split('?')
    if (subProjects.some((project) => project.path === pathname)) {
      res.statusCode = 302
      res.setHeader('Location', `${pathname}/${search ? `?${search}` : ''}`)
      res.end()
      return
    }
    next()
  }

  return {
    name: 'sub-project-trailing-slash',
    configureServer(server) {
      server.middlewares.use(redirect)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect)
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [vue(), vueJsx(), trailingSlashRedirectPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: Object.fromEntries(
      subProjects.map(({ path, target }) => [
        path,
        {
          target,
          changeOrigin: true,
          ws: true,
        },
      ]),
    ),
  },
  preview: {
    proxy: {},
  },
})
