---
nav:
  title: 组件
  order: 1
group:
  title: 通用
  order: 1
toc: content
---

# ComponentName 组件名

组件描述

## 何时使用

- 使用场景 1
- 使用场景 2

## 代码演示

### 基础用法

最简单的用法。

```tsx
import { ComponentName } from 'test-wellhole';

export default () => (
  <ComponentName>内容</ComponentName>
);
```

### 高级用法

更多配置选项。

```tsx
import { ComponentName } from 'test-wellhole';

export default () => (
  <ComponentName className="custom-class">
    自定义内容
  </ComponentName>
);
```

## API

### ComponentNameProps

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 子元素 | `ReactNode` | - |
| className | 自定义类名 | `string` | - |
| style | 自定义样式 | `CSSProperties` | - |
