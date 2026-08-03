import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the Boat Registration & Insurance Upload System
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
});
