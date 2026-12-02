import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
const path = (name: string) => fileURLToPath(new URL(name, import.meta.url))
export default defineConfig({
  plugins: [react(), tailwindcss(), { name: 'preview-only-sandbox', resolveId(id) { if (id === 'virtual:kettu-sandbox-shim' || id === 'virtual:kettu-page-runtime') return '\0preview-shim' }, load(id) { if (id === '\0preview-shim') return 'export default ""' } }],
  resolve: { alias: [{ find: '@renderer', replacement: path('./src/renderer/src') }, { find: '@shared', replacement: path('./src/shared') }, { find: /^cn$/, replacement: path('./src/renderer/src/lib/utils.ts') }] },
  define: { __KETTU_VERSION__: JSON.stringify('0.1.30-preview'), __KETTU_HOSTED__: 'false', __KETTU_RELAY_BUILD__: 'false', __KETTU_ACCOUNT_URL__: '""', __KETTU_RELAY_URL__: '""', __KETTU_REGION_KEYS__: '""' },
  build: { chunkSizeWarningLimit: 3000 },
})