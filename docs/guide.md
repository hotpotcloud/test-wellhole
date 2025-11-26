# 快速开始

## 安装

使用 npm、yarn 或 pnpm 安装：

```bash
npm install test-wellhole
# 或
pnpm add test-wellhole
# 或
yarn add test-wellhole
```

## 使用

### 完整引入

```tsx | pure
import { Button } from 'test-wellhole';
import 'test-wellhole/dist/test-wellhole.css';

export default () => (
  <Button type="primary">Hello World</Button>
);
```

### 按需引入

组件库基于 ES Module，配合现代打包工具会自动进行 Tree Shaking。

```tsx | pure
// 只会打包 Button 组件
import { Button } from 'test-wellhole';
```

## TypeScript

组件库使用 TypeScript 编写，提供完整的类型定义。

```tsx | pure
import type { ButtonProps } from 'test-wellhole';

const props: ButtonProps = {
  type: 'primary',
  size: 'medium',
};
```

## 主题定制

组件库使用 Less 变量管理主题，支持自定义主题色。

```less
// 覆盖主题变量
@primary-color: #00b96b;
@border-radius-base: 8px;
```

## 浏览器支持

现代浏览器和 IE11（需要 polyfills）。
