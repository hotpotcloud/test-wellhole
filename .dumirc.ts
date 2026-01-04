import { defineConfig } from 'dumi'
import path from 'path'

export default defineConfig({
  outputPath: 'docs-dist',
  themeConfig: {
    name: 'Wellhole    ',
    nav: [
      { title: '指南', link: '/guide' },
      { title: '指南2', link: '/guide' },
      { title: '组件', link: '/components/button' },
    ],
  },
  alias: {
    'test-wellhole': path.resolve(__dirname, './src'),
  },
  styles: [`.dumi-default-header-left { width: auto !important; }`],
})
