# 项目架构设计

参考 [webviz-subsurface-components](https://github.com/equinor/webviz-subsurface-components) 的架构设计。

## 架构特点

### 1. 模块化设计

每个组件作为独立模块，便于：
- 独立开发和测试
- 按需引入
- 版本管理
- 代码复用

### 2. 标准化结构

```
src/
├── Button/                    # 组件模块
│   ├── index.tsx             # 组件实现
│   ├── index.md              # 组件文档
│   ├── style.less            # 组件样式
│   ├── demos/                # 示例（可选）
│   │   ├── basic.tsx
│   │   └── advanced.tsx
│   └── __tests__/            # 测试（可选）
│       └── index.test.tsx
├── Input/                     # 另一个组件
├── shared/                    # 共享工具
│   ├── hooks/                # 自定义 Hooks
│   ├── utils/                # 工具函数
│   └── types/                # 共享类型
├── styles/                    # 全局样式
│   ├── variables.less        # 主题变量
│   ├── mixins.less           # Less mixins
│   └── reset.less            # 样式重置
└── index.ts                   # 统一导出
```

## 组件开发规范

### 组件模板

```tsx
// src/ComponentName/index.tsx
import type { FC, ReactNode } from 'react';
import './style.less';

/**
 * 组件属性接口
 */
export interface ComponentNameProps {
  /** 子元素 */
  children?: ReactNode;
  /** 组件类型 */
  type?: 'primary' | 'default';
  /** 是否禁用 */
  disabled?: boolean;
  /** 点击回调 */
  onClick?: () => void;
}

/**
 * ComponentName 组件
 * 
 * @example
 * ```tsx
 * <ComponentName type="primary">内容</ComponentName>
 * ```
 */
const ComponentName: FC<ComponentNameProps> = ({
  children,
  type = 'default',
  disabled = false,
  onClick,
}) => {
  return (
    <div 
      className={`component-name component-name--${type}`}
      onClick={disabled ? undefined : onClick}
    >
      {children}
    </div>
  );
};

export default ComponentName;
```

### 样式规范

使用 BEM 命名规范：

```less
// src/ComponentName/style.less
@import '../styles/variables.less';

.component-name {
  // Block 基础样式
  padding: @spacing-md;
  border-radius: @border-radius-base;
  
  // Element 元素样式
  &__header {
    font-weight: bold;
  }
  
  &__body {
    padding: @spacing-sm;
  }
  
  // Modifier 修饰符样式
  &--primary {
    background: @primary-color;
    color: @background-color;
  }
  
  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}
```

### 文档规范

```md
---
nav:
  title: 组件
  order: 1
group:
  title: 基础组件
  order: 1
toc: content
---

# ComponentName 组件名

一句话描述组件的作用。

## 何时使用

- 场景 1
- 场景 2
- 场景 3

## 代码演示

### 基础用法

最简单的用法。

\`\`\`tsx
import { ComponentName } from 'test-wellhole';

export default () => (
  <ComponentName>基础示例</ComponentName>
);
\`\`\`

### 不同类型

展示不同类型的组件。

\`\`\`tsx
import { ComponentName } from 'test-wellhole';

export default () => (
  <div style={{ display: 'flex', gap: '12px' }}>
    <ComponentName type="primary">Primary</ComponentName>
    <ComponentName type="default">Default</ComponentName>
  </div>
);
\`\`\`

## API

### ComponentNameProps

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| type | 组件类型 | `'primary' \| 'default'` | `'default'` | - |
| disabled | 是否禁用 | `boolean` | `false` | - |
| onClick | 点击回调 | `() => void` | - | - |
| children | 子元素 | `ReactNode` | - | - |

## 主题定制

组件提供以下 CSS 变量用于主题定制：

| 变量名 | 说明 | 默认值 |
| --- | --- | --- |
| `@primary-color` | 主色 | `#1890ff` |
| `@border-radius-base` | 圆角 | `4px` |
| `@spacing-md` | 间距 | `16px` |

## 注意事项

- 注意事项 1
- 注意事项 2

## FAQ

### 常见问题 1？

解答内容。

### 常见问题 2？

解答内容。
```

## 共享模块

### Hooks

```tsx
// src/shared/hooks/useToggle.ts
import { useState, useCallback } from 'react';

export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);
  
  const setTrue = useCallback(() => {
    setValue(true);
  }, []);
  
  const setFalse = useCallback(() => {
    setValue(false);
  }, []);
  
  return { value, toggle, setTrue, setFalse };
}
```

### Utils

```tsx
// src/shared/utils/classnames.ts
export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

// 使用
import { classNames } from '../shared/utils/classnames';

const className = classNames(
  'btn',
  type && `btn--${type}`,
  disabled && 'btn--disabled'
);
```

### Types

```tsx
// src/shared/types/common.ts
export type Size = 'small' | 'medium' | 'large';
export type Type = 'primary' | 'default' | 'danger';

export interface BaseComponentProps {
  className?: string;
  style?: React.CSSProperties;
}
```

## 构建配置

### Vite 配置

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: './tsconfig.build.json',
      outDir: 'dist',
      insertTypesEntry: true,
      rollupTypes: true,
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: './dist',
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'TestWellhole',
      formats: ['es', 'umd'],
      fileName: format => (format === 'es' ? 'index.js' : 'index.umd.cjs'),
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime',
        },
        // 保留样式文件
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') {
            return 'test-wellhole.css';
          }
          return assetInfo.name;
        },
      },
    },
  },
});
```

### dumi 配置

```ts
// .dumirc.ts
import { defineConfig } from 'dumi';
import path from 'path';

export default defineConfig({
  outputPath: 'docs-dist',
  themeConfig: {
    name: 'Test Wellhole',
    logo: '/logo.svg',
    nav: [
      { title: '指南', link: '/guide' },
      { title: '组件', link: '/components/button' },
      { title: 'GitHub', link: 'https://github.com/yourusername/test-wellhole' },
    ],
    socialLinks: {
      github: 'https://github.com/yourusername/test-wellhole',
    },
    footer: 'MIT Licensed | Copyright © 2025',
  },
  alias: {
    'test-wellhole': path.resolve(__dirname, './src'),
    '@': path.resolve(__dirname, './src'),
  },
  styles: [
    `.dumi-default-header-left { width: auto !important; }`,
  ],
});
```

## 发布流程

### 1. 版本管理

使用语义化版本：

```bash
# 补丁版本（bug 修复）
npm version patch  # 0.0.1 -> 0.0.2

# 次版本（新功能）
npm version minor  # 0.0.1 -> 0.1.0

# 主版本（破坏性变更）
npm version major  # 0.0.1 -> 1.0.0
```

### 2. 构建

```bash
# 构建组件库
pnpm build

# 构建文档
pnpm docs:build
```

### 3. 发布

```bash
# 发布到 npm
npm publish

# 部署文档
# 将 docs-dist/ 部署到服务器
```

## 最佳实践

### 1. 组件设计原则

- **单一职责**：每个组件只做一件事
- **可组合**：通过组合小组件构建复杂功能
- **可配置**：提供合理的 Props 配置
- **可扩展**：支持自定义样式和行为

### 2. 性能优化

- 使用 `React.memo` 避免不必要的重渲染
- 使用 `useMemo` 和 `useCallback` 缓存计算和函数
- 懒加载大型组件
- 优化样式文件大小

### 3. 可访问性

- 提供合适的 ARIA 属性
- 支持键盘导航
- 提供语义化的 HTML 结构
- 支持屏幕阅读器

### 4. 测试

- 单元测试：测试组件逻辑
- 快照测试：测试组件渲染
- 集成测试：测试组件交互
- E2E 测试：测试完整流程

## 参考资源

- [webviz-subsurface-components](https://github.com/equinor/webviz-subsurface-components)
- [Ant Design](https://ant.design/)
- [Material-UI](https://mui.com/)
- [dumi 官方文档](https://d.umijs.org/)
