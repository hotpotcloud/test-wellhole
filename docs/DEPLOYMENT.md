# 文档部署指南

本指南介绍如何部署组件库文档站点。

## 部署方案

### 方案一：GitHub Pages（推荐）

#### 1. 配置构建脚本

在 `package.json` 中添加：

```json
{
  "scripts": {
    "docs:build": "vite build --mode production",
    "docs:preview": "vite preview"
  }
}
```

#### 2. 配置 Vite

更新 `vite.config.ts`：

```ts
export default defineConfig(({ command, mode }) => {
  const isDev = command === 'serve'
  const isDocs = mode === 'production' && !process.env.LIB_BUILD

  return {
    base: isDocs ? '/test-wellhole/' : '/',
    // ... 其他配置
  }
})
```

#### 3. 创建 GitHub Actions 工作流

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy Docs

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build docs
        run: pnpm docs:build
        
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

#### 4. 启用 GitHub Pages

1. 进入仓库 Settings
2. 找到 Pages 设置
3. Source 选择 `gh-pages` 分支
4. 保存

访问 `https://yourusername.github.io/test-wellhole/`

### 方案二：Vercel

#### 1. 安装 Vercel CLI

```bash
npm i -g vercel
```

#### 2. 登录并部署

```bash
vercel login
vercel
```

#### 3. 配置 vercel.json

```json
{
  "buildCommand": "pnpm docs:build",
  "outputDirectory": "dist",
  "devCommand": "pnpm dev",
  "installCommand": "pnpm install"
}
```

### 方案三：Netlify

#### 1. 创建 netlify.toml

```toml
[build]
  command = "pnpm docs:build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 2. 连接仓库

1. 登录 Netlify
2. 点击 "New site from Git"
3. 选择你的仓库
4. 自动部署

### 方案四：自建服务器

#### 使用 Nginx

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/test-wellhole;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 启用 gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

部署步骤：

```bash
# 构建
pnpm docs:build

# 上传到服务器
scp -r dist/* user@server:/var/www/test-wellhole/

# 重启 Nginx
ssh user@server "sudo systemctl restart nginx"
```

## 自动化部署

### 使用 GitHub Actions

完整的 CI/CD 工作流：

```yaml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm lint

  build:
    runs-on: ubuntu-latest
    needs: lint
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build

  deploy-docs:
    runs-on: ubuntu-latest
    needs: build
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm docs:build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 环境变量

### 开发环境

创建 `.env.development`：

```env
VITE_APP_TITLE=Test Wellhole - Development
VITE_API_URL=http://localhost:3000
```

### 生产环境

创建 `.env.production`：

```env
VITE_APP_TITLE=Test Wellhole
VITE_API_URL=https://api.your-domain.com
```

在代码中使用：

```tsx
const title = import.meta.env.VITE_APP_TITLE
```

## 性能优化

### 1. 代码分割

```tsx
import { lazy, Suspense } from 'react'

const ComponentDemo = lazy(() => import('./components/ComponentDemo'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ComponentDemo />
    </Suspense>
  )
}
```

### 2. 资源压缩

在 `vite.config.ts` 中配置：

```ts
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
})
```

### 3. CDN 加速

使用 CDN 加载依赖：

```ts
export default defineConfig({
  build: {
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
})
```

在 `index.html` 中引入：

```html
<script crossorigin src="https://unpkg.com/react@19/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@19/umd/react-dom.production.min.js"></script>
```

## 监控和分析

### Google Analytics

在 `index.html` 中添加：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry 错误监控

```bash
pnpm add @sentry/react
```

```tsx
import * as Sentry from '@sentry/react'

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
  environment: import.meta.env.MODE,
})
```

## 域名配置

### 自定义域名

1. 在 `public/` 目录创建 `CNAME` 文件：

```
docs.your-domain.com
```

2. 在域名提供商处添加 CNAME 记录：

```
docs.your-domain.com -> yourusername.github.io
```

### SSL 证书

GitHub Pages 自动提供 SSL 证书，自建服务器可使用 Let's Encrypt：

```bash
sudo certbot --nginx -d docs.your-domain.com
```

## 常见问题

### Q: 部署后页面空白？

A: 检查 `base` 配置是否正确，确保资源路径正确。

### Q: 刷新页面 404？

A: 配置服务器将所有请求重定向到 `index.html`。

### Q: 样式丢失？

A: 确保 CSS 文件正确打包，检查网络请求。

### Q: 如何回滚部署？

A: 
- GitHub Pages: 切换到之前的 commit 重新部署
- Vercel/Netlify: 在控制台选择之前的部署版本

## 最佳实践

1. **使用 CDN**: 加速静态资源加载
2. **启用缓存**: 合理设置缓存策略
3. **压缩资源**: 启用 gzip/brotli 压缩
4. **监控性能**: 使用 Lighthouse 等工具监控
5. **自动化部署**: 使用 CI/CD 自动部署
6. **版本管理**: 为每个版本创建独立的文档

## 参考资源

- [Vite 部署文档](https://vitejs.dev/guide/static-deploy.html)
- [GitHub Pages 文档](https://docs.github.com/en/pages)
- [Vercel 文档](https://vercel.com/docs)
- [Netlify 文档](https://docs.netlify.com/)
