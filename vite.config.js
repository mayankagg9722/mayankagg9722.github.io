import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

// Render the same React tree at build time so GitHub Pages serves a complete profile.
const prerender = {
  name: 'prerender-profile',
  apply: 'build',
  async transformIndexHtml(html, { path }) {
    if (path !== '/index.html') return html
    const server = await createServer({
      configFile: false,
      server: { middlewareMode: true, hmr: false, watch: null },
      optimizeDeps: { noDiscovery: true },
    })
    try {
      const { default: App } = await server.ssrLoadModule('/src/App.jsx')
      const content = renderToString(createElement(App))
      return html.replace(/\r+\n/g, '\n').replace('<div id="root"></div>', () => `<div id="root">${content}</div>`)
    } finally {
      await server.close()
    }
  },
}

export default defineConfig({
  plugins: [react(), prerender],
  base: '/',
  build: {
    // Enable minification for better performance
    minify: 'terser',
    terserOptions: {
      compress: {
        pure_funcs: ['console.log'],
      },
    },
    // Code splitting for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
        },
      },
    },
    // Optimize chunk size
    chunkSizeWarningLimit: 1000,
  },
  // Performance optimizations
  optimizeDeps: {
    include: ['react', 'react-dom', 'lucide-react'],
  },
})
