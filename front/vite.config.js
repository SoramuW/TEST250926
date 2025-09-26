import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,                     // ← 0.0.0.0 で listen
    port: 5173,                     // ← 明示
    // watch: { usePolling: true }, // ← 必要なら有効化（WSL 対策）
    // hmr: { port: 24678 },        // ← 明示したい時だけ
  },
})
