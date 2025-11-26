---
hero:
  title: Test Wellhole
  description: 一个基于 React + TypeScript + Less 的现代化组件库
  actions:
    - text: 快速开始
      link: /guide
    - text: 组件列表
      link: /components/button
features:
  - title: TypeScript
    emoji: 💪
    description: 使用 TypeScript 编写，提供完整的类型定义
  - title: 主题定制
    emoji: 🎨
    description: 基于 Less 变量，支持灵活的主题定制
  - title: 开箱即用
    emoji: 📦
    description: 高质量的 React 组件，开箱即用
---

## 安装

```bash
npm install test-wellhole
# 或
pnpm add test-wellhole
```

## 快速开始

```tsx | pure
import { Button } from 'test-wellhole';
import 'test-wellhole/dist/test-wellhole.css';

export default () => (
  <Button type="primary">点击我</Button>
);
```
