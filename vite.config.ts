import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import dts from 'vite-plugin-dts'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isDev = command === 'serve'

  return {
    plugins: [
      react(),
      !isDev &&
        dts({
          tsconfigPath: './tsconfig.build.json',
          outDir: 'dist',
          insertTypesEntry: true,
          rollupTypes: true,
        }),
    ].filter(Boolean),
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    root: isDev ? './example' : './',
    build: {
      outDir: isDev ? 'dist' : './dist',
      lib: isDev
        ? undefined
        : {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'TestWellhole',
            formats: ['es', 'umd'],
            fileName: format => (format === 'es' ? 'index.js' : 'index.umd.cjs'),
          },
      rollupOptions: isDev
        ? undefined
        : {
            external: ['react', 'react-dom', 'react/jsx-runtime'],
            output: {
              globals: {
                react: 'React',
                'react-dom': 'ReactDOM',
                'react/jsx-runtime': 'jsxRuntime',
              },
            },
          },
    },
  }
})
