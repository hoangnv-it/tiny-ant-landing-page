// Phòng chụp: chạy chính mã nguồn app Tiny Ant (repo bên cạnh) với dữ liệu giả để chụp ảnh màn hình.
// Không gọi mạng: supabase, đăng nhập, luồng học được thay bằng bản giả.
// Dùng qua: node scripts/app-shots/shoot.mjs (xem đầu file đó).
import { defineConfig } from 'vite'
import { createRequire } from 'module'
import path from 'path'
import { fileURLToPath } from 'url'

const HERE = path.dirname(fileURLToPath(import.meta.url)).replace(/\\/g, '/')
const APP = (process.env.TINYANT_APP || path.resolve(HERE, '../../../Tiny Ant/frontend')).replace(/\\/g, '/')
const req = createRequire(APP + '/package.json')
const react = req('@vitejs/plugin-react').default
const tailwind = req('tailwindcss')
const autoprefixer = req('autoprefixer')
const H = APP + '/tests/helpers/'
const MOCKS = [
  [/lib\/supabaseClient(\.js)?$/, HERE + '/mock-supabase.js'],
  [/context\/AuthContext(\.jsx)?$/, H + 'mock-auth.js'],
  [/context\/LearningFlowContext(\.jsx)?$/, H + 'mock-flow.js'],
  [/^canvas-confetti$/, H + 'mock-confetti.js'],
]

export default defineConfig({
  root: HERE,
  publicDir: APP + '/public',
  cacheDir: HERE + '/.vite',
  plugins: [
    {
      name: 'mocks',
      enforce: 'pre',
      resolveId(id) {
        for (const [re, f] of MOCKS) if (re.test(id)) return f
      },
    },
    react(),
  ],
  resolve: {
    alias: { '@app': APP + '/src', '@mock': HERE + '/mock-supabase.js', '@auth': H + 'mock-auth.js' },
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },
  css: { postcss: { plugins: [tailwind({ config: APP + '/tailwind.config.js' }), autoprefixer] } },
  define: {
    __APP_VERSION__: JSON.stringify('shots'),
    'import.meta.env.VITE_SUPABASE_URL': JSON.stringify('http://localhost:1'),
    'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify('x'),
    'import.meta.env.VITE_API_BASE_URL': JSON.stringify(''),
  },
  server: { port: 5199, strictPort: true, fs: { strict: false } },
})
