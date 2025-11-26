# Test Wellhole

一个基于 React + TypeScript + Less 的现代化组件库

## 特性

- 🚀 基于 Vite 构建，开发体验极佳
- 💪 使用 TypeScript 编写，提供完整的类型定义
- 🎨 Less 样式管理，支持主题定制
- 📦 支持 ES Module 和 UMD 两种格式
- 🔧 完善的开发工具链（ESLint + Prettier + Husky）
- 📖 内置组件文档预览系统

## 安装

```bash
npm install test-wellhole
# 或
pnpm add test-wellhole
# 或
yarn add test-wellhole
```

## 快速开始

```tsx
import { Button } from 'test-wellhole'
import 'test-wellhole/style.css'

function App() {
  return (
    <Button type="primary" onClick={() => console.log('clicked')}>
      点击我
    </Button>
  )
}
```

## 组件

目前包含以下组件：

- **Button** - 按钮

更多组件正在开发中...

详细的组件 API 文档请查看：
- [在线文档](https://your-docs-site.com)（部署后）
- [本地预览](docs/API.md)
- 运行 `pnpm dev` 查看交互式文档

## 主题定制

组件库使用 Less 变量管理主题，支持自定义主题色。

详细的主题定制指南请查看 [主题文档](docs/THEME.md)。

## 开发

### 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建
pnpm build
```

### 开发文档

- [快速开始指南](docs/QUICK_START.md) - 5 分钟上手开发
- [贡献指南](CONTRIBUTING.md) - 详细的开发规范和流程
- [发布检查清单](docs/RELEASE_CHECKLIST.md) - 发布前的完整检查

### 常用命令

```bash
pnpm dev              # 启动开发服务器
pnpm build            # 构建生产版本
pnpm lint             # 代码检查
pnpm lint:fix         # 自动修复代码问题
pnpm format           # 格式化代码
```

## 技术栈

- React 19 + TypeScript 5
- Vite 7 + Less 4
- ESLint 9 + Prettier 3
- Husky 9 + lint-staged 16

## 文档

- 📖 [组件 API 文档](docs/API.md) - 详细的组件 API 说明
- 🎨 [主题定制指南](docs/THEME.md) - 如何定制主题
- 🚀 [快速开始](docs/QUICK_START.md) - 5 分钟上手开发
- 🤝 [贡献指南](CONTRIBUTING.md) - 如何参与贡献
- 📦 [发布检查清单](docs/RELEASE_CHECKLIST.md) - 发布前检查
- 🌐 [部署指南](docs/DEPLOYMENT.md) - 文档站点部署
- 📝 [更新日志](CHANGELOG.md) - 版本变更记录

## 贡献

欢迎贡献代码！请查看 [贡献指南](CONTRIBUTING.md) 了解详细信息。

## License

MIT © [Your Name]
