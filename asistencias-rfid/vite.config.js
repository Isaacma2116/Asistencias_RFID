import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Permite conexiones desde cualquier dispositivo
    port: 5173,
    strictPort: true,
    // Configuración para que el WebSocket HMR funcione desde dispositivos externos
    hmr: {
      host: '192.168.100.47', // Usa la misma IP que tu backend
      protocol: 'ws',
      port: 5173
    },
    // Proxy opcional - si prefieres no modificar el .env, puedes usar proxy
    // proxy: {
    //   '/api': {
    //     target: 'http://192.168.100.47:3000',
    //     changeOrigin: true,
    //     secure: false
    //   }
    // }
  }
})