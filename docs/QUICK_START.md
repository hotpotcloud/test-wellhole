# 快速开始指南

本指南将帮助你快速上手 Test Wellhole 组件库的开发。

## 5 分钟快速开始

### 1. 克隆并安装

```bash
git clone <repository-url>
cd test-wellhole
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:5173 查看组件文档。

### 3. 创建你的第一个组件

#### 步骤 1: 创建组件文件

```bash
# 创建组件目录
mkdir -p src/components/Card
```

创建 `src/components/Card/index.tsx`:

```tsx
import type { FC, ReactNode } from 'react'
import './style.less'

export interface CardProps {
  title?: string
  children: ReactNode
  bordered?: boolean
}

const Card: FC<CardProps> = ({ 
  title, 
  children, 
  bordered = true 
}) => {
  return (
    <div className={`card ${bordered ? 'card-bordered' : ''}`}>
      {title && <div className="card-header">{title}</div>}
      <div className="card-body">{children}</div>
    </div>
  )
}

export default Card
```

创建 `src/components/Card/style.less`:

```less
@import '../../styles/variables.less';

.card {
  background: @background-color;
  border-radius: @border-radius-base;
  overflow: hidden;

  &-bordered {
    border: 1px solid @border-color;
  }

  &-header {
    padding: @spacing-md @spacing-lg;
    border-bottom: 1px solid @border-color;
    font-weight: 500;
    font-size: @font-size-lg;
  }

  &-body {
    padding: @spacing-lg;
  }
}
```

#### 步骤 2: 导出组件

在 `src/index.ts` 中添加：

```tsx
export { default as Card } from './components/Card/index.tsx'
export type { CardProps } from './components/Card/index.tsx'
```

#### 步骤 3: 创建演示文档

创建 `example/demos/CardDemo.tsx`:

```tsx
import { Card } from '../../src/index.ts'
import type { DemoSection } from './index.tsx'

const CardDemo: DemoSection[] = [
  {
    title: '基础用法',
    description: '最简单的卡片用法',
    component: (
      <Card title="卡片标题">
        <p>这是卡片内容</p>
      </Card>
    ),
    code: `<Card title="卡片标题">
  <p>这是卡片内容</p>
</Card>`,
  },
  {
    title: '无边框',
    description: '设置 bordered={false} 可以去除边框',
    component: (
      <Card title="无边框卡片" bordered={false}>
        <p>这是无边框卡片</p>
      </Card>
    ),
    code: `<Card title="无边框卡片" bordered={false}>
  <p>这是无边框卡片</p>
</Card>`,
  },
]

export default CardDemo
```

在 `example/demos/index.tsx` 中注册：

```tsx
import CardDemo from './CardDemo.tsx'

export const demos: DemoConfig[] = [
  // ...existing demos
  {
    id: 'card',
    title: 'Card 卡片',
    description: '通用卡片容器',
    sections: CardDemo,
  },
]
```

#### 步骤 4: 查看效果

保存文件后，浏览器会自动刷新，你可以在侧边栏看到新增的 Card 组件。

### 4. 提交代码

```bash
git add .
git commit -m "feat(Card): add Card component"
git push
```

## 常用命令

```bash
# 开发
pnpm dev              # 启动开发服务器
pnpm build            # 构建生产版本
pnpm preview          # 预览构建结果

# 代码质量
pnpm lint             # 检查代码
pnpm lint:fix         # 自动修复问题
pnpm format           # 格式化代码

# 版本管理
npm version patch     # 发布补丁版本
npm version minor     # 发布次版本
npm version major     # 发布主版本
npm publish           # 发布到 npm
```

## 开发技巧

### 1. 使用主题变量

始终使用主题变量而非硬编码：

```less
// ❌ 不推荐
.component {
  color: #333;
  padding: 16px;
  border-radius: 4px;
}

// ✅ 推荐
.component {
  color: @text-color;
  padding: @spacing-md;
  border-radius: @border-radius-base;
}
```

### 2. 组件 Props 设计

- 提供合理的默认值
- 使用可选属性（`?`）
- 导出 Props 类型
- 添加 JSDoc 注释

```tsx
export interface ComponentProps {
  /** 组件标题 */
  title?: string
  /** 组件类型 */
  type?: 'primary' | 'default'
  /** 是否禁用 */
  disabled?: boolean
  /** 点击回调 */
  onClick?: () => void
}
```

### 3. 样式命名规范

使用 BEM 命名规范：

```less
.card {                    // Block
  &-header {              // Element
    &-title {             // Element
    }
  }
  
  &-bordered {            // Modifier
  }
  
  &-body {                // Element
  }
}
```

### 4. 代码组织

保持文件简洁，单一职责：

```
Component/
├── index.tsx           # 主组件
├── style.less          # 样式
├── types.ts            # 类型定义（如果复杂）
└── utils.ts            # 工具函数（如果需要）
```

### 5. 性能优化

- 使用 `React.memo` 优化不必要的重渲染
- 使用 `useMemo` 和 `useCallback` 缓存计算和函数
- 避免在渲染函数中创建新对象/数组

```tsx
import { memo, useMemo } from 'react'

const Component = memo<ComponentProps>(({ data }) => {
  const processedData = useMemo(() => {
    return data.map(/* ... */)
  }, [data])
  
  return <div>{/* ... */}</div>
})
```

## 下一步

- 阅读 [完整文档](../README.md)
- 查看 [贡献指南](../CONTRIBUTING.md)
- 浏览 [现有组件](../src/components/) 学习最佳实践
- 加入讨论，提出你的想法

## 需要帮助？

- 查看 [常见问题](../README.md#常见问题)
- 提交 [Issue](https://github.com/yourusername/test-wellhole/issues)
- 查看现有的 [Pull Requests](https://github.com/yourusername/test-wellhole/pulls)

祝你开发愉快！🚀
