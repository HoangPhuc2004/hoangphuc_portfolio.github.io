import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command, mode }) => {
  const isDev = mode === 'development';
  // Project repo HoangPhuc2004/hoangphuc_portfolio.github.io is served under /hoangphuc_portfolio.github.io/ on GitHub Pages.
  const base =
    process.env.VITE_BASE_PATH ??
    (command === 'build' ? '/hoangphuc_portfolio.github.io/' : '/');

  return {
    base,
    build: {
      sourcemap: isDev ? 'inline' : false,
      minify: !isDev,
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: parseInt(process.env.PORT || '8443', 10),
    },
    preview: {
      host: '0.0.0.0',
      port: parseInt(process.env.PORT || '8443', 10),
    },
  };
});
