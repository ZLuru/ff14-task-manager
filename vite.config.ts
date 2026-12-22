import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages のサブパス公開およびローカル開発の両方で動作するよう相対パスを指定
export default defineConfig({
  base: './',
  plugins: [react()],
})
