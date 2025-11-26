# 项目结构说明

## 目录结构

```
test-wellhole/
├── src/                          # 组件库源码
│   ├── components/               # 组件目录（旧结构，待迁移）
│   │   └── Button/
│   │       ├── index.tsx
│   │       └── style.less
│   ├── Button/                   # 组件目录（新结构，推荐）
│   │   ├── index.tsx             # 组件实现
│   │   ├── index.md              # 组件文档（dumi）
│   │   └── style.less            # 组件样式
│   ├── styles/                   # 全局样式
│   │   ├── variables.less        # 主题变量
│   │   └── reset.less            # 样式重置
│   └── index.ts                  # 组件库入口
│
├── docs/                         # 文档目录
│   ├── index.md                  # 首页
│   └── guide.md                  # 快速开始
│
├── dist/                         # 构建产物（组件库）
│   ├── index.js                  # ES Module
│   ├── index.umd.cjs             # UMD
│   ├── index.d.ts                # 类型声明
│   └── test-wellhole.css         # 样式文件
│
├── docs-dist/                    # 构建产物（文档站点）
│
├── .dumi/                        # dumi 临时文件
├── .husky/                       # Git hooks
├── .vscode/                      # VSCode 配置
│
├── .dumirc.ts                    # dumi 配置
├── vite.config.ts                # Vite 配置（组件库构建）
├── tsconfig.json                 # TypeScript 配置
├── tsconfig.app.json             # 应用 TS 配置
├── tsconfig.build.json           # 构建 TS 配置
├── tsconfig.dumi.json            # dumi TS 配置
├── tsconfig.node.json            # Node TS 配置
├── eslint.config.js              # ESLint 配置
├── .prettierrc                   # Prettier 配置
├── .gitignore                    # Git 忽略文件
├── .npmignore                    # npm 发布忽略文件
├── package.json                  # 项目配置
├── README.md                     # 项目说明
├── CHANGELOG.md                  # 更新日志
└── CONTRIBUTING.md               # 贡献指南
```

## 组件开发流程

### 1. 创建组件

在 `src/` 目录下创建组件文件夹（推荐新结构）：

```
src/YourComponent/
├── index.tsx          # 组件实现
├── index.md           # 组件文档
└── style.less         # 组件样式
```

### 2. 组件实现

**src/YourComponent/index.tsx**

```tsx
import type { FC, ReactNode } from 'react';
import './style.less';

export interface YourComponentProps {
  children?: ReactNode;
}

const YourComponent: FC<YourComponentProps> = ({ children }) => {
  return <div className="your-component">{children}</div>;
};

export default YourComponent;
```

### 3. 组件样式

**src/YourComponent/style.less**

```less
@import '../styles/variables.less';

.your-component {
  padding: @spacing-md;
  border-radius: @border-radius-base;
}
```

### 4. 组件文档

**src/YourComponent/index.md**

```md
---
nav:
  title: 组件
group:
  title: 通用
toc: content
---

# YourComponent 组件名

组件描述

## 代码演示

### 基础用法

\`\`\`tsx
import { YourComponent } from 'test-wellhole';

export default () => (
  <YourComponent>内容</YourComponent>
);
\`\`\`

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 内容 | `ReactNode` | - |
```

### 5. 导出组件

在 `src/index.ts` 中添加：

```ts
export { default as YourComponent } from './YourComponent';
export type { YourComponentProps } from './YourComponent';
```

### 6. 预览和测试

```bash
# 启动文档站点
pnpm dev

# 访问 http://localhost:8000
```

## 构建和发布

### 构建组件库

```bash
pnpm build
```

输出到 `dist/` 目录：
- `index.js` - ES Module
- `index.umd.cjs` - UMD
- `index.d.ts` - 类型声明
- `test-wellhole.css` - 样式文件

### 构建文档站点

```bash
pnpm docs:build
```

输出到 `docs-dist/` 目录，可以部署到静态服务器。

### 发布到 npm

```bash
# 更新版本
npm version patch|minor|major

# 发布
npm publish
```

## 开发命令

```bash
pnpm dev              # 启动文档站点
pnpm build            # 构建组件库
pnpm docs:build       # 构建文档站点
pnpm docs:preview     # 预览文档构建结果
pnpm lint             # 代码检查
pnpm lint:fix         # 自动修复
pnpm format           # 格式化代码
```

## 技术栈

- **React 19** - UI 框架
- **TypeScript 5** - 类型系统
- **Vite 7** - 组件库构建工具
- **dumi 2** - 文档工具
- **Less 4** - 样式预处理器
- **ESLint 9** - 代码检查
- **Prettier 3** - 代码格式化
- **Husky 9** - Git hooks

## 注意事项

### 组件目录结构

项目中存在两种组件目录结构：

1. **旧结构**（待迁移）：`src/components/Button/`
2. **新结构**（推荐）：`src/Button/`

新结构的优势：
- 组件文档（`.md`）和组件代码在同一目录
- dumi 可以自动识别和生成文档
- 更符合 dumi 的最佳实践

建议逐步将旧结构的组件迁移到新结构。

### 代码示例

在文档中的代码示例：

- **可运行示例**：直接写 `tsx` 代码块
- **纯展示代码**：使用 `tsx | pure` 标记

```md
\`\`\`tsx
// 这段代码会在文档中实时运行
import { Button } from 'test-wellhole';
export default () => <Button>Click</Button>;
\`\`\`

\`\`\`tsx | pure
// 这段代码只展示，不运行
import { Button } from 'test-wellhole';
\`\`\`
```

### 别名配置

在 `.dumirc.ts` 中配置了别名：

```ts
alias: {
  'test-wellhole': path.resolve(__dirname, './src'),
}
```

这样在文档中可以直接使用 `import { Button } from 'test-wellhole'`。

## 常见问题

### Q: 为什么删除了 example 文件夹？

A: dumi 本身就提供了组件预览和文档功能，比自己写的 example 更强大，所以不再需要单独的 example 目录。

### Q: 如何添加新的文档页面？

A: 在 `docs/` 目录下创建 `.md` 文件即可，dumi 会自动识别。

### Q: 如何自定义文档主题？

A: 在 `.dumirc.ts` 中配置 `themeConfig`，详见 [dumi 官方文档](https://d.umijs.org/)。

### Q: 构建后的文件在哪里？

A: 
- 组件库：`dist/` 目录
- 文档站点：`docs-dist/` 目录
