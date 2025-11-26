---
nav:
  title: 组件
  order: 1
group:
  title: 通用
  order: 1
toc: content
---

# Button 按钮

按钮用于开始一个即时操作。

## 何时使用

标记了一个（或封装一组）操作命令，响应用户点击行为，触发相应的业务逻辑。

## 代码演示

### 按钮类型

按钮有三种类型：主按钮、次按钮、危险按钮。

```tsx
import { Button } from 'test-wellhole';

export default () => (
  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
    <Button type="primary">Primary</Button>
    <Button type="default">Default</Button>
    <Button type="danger">Danger</Button>
  </div>
);
```

### 按钮尺寸

按钮有大、中、小三种尺寸。

```tsx
import { Button } from 'test-wellhole';

export default () => (
  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
    <Button type="primary" size="small">Small</Button>
    <Button type="primary" size="medium">Medium</Button>
    <Button type="primary" size="large">Large</Button>
  </div>
);
```

### 禁用状态

添加 `disabled` 属性即可让按钮处于不可用状态。

```tsx
import { Button } from 'test-wellhole';

export default () => (
  <div style={{ display: 'flex', gap: '12px' }}>
    <Button type="primary" disabled>Primary</Button>
    <Button type="default" disabled>Default</Button>
    <Button type="danger" disabled>Danger</Button>
  </div>
);
```

### 点击事件

```tsx
import { Button } from 'test-wellhole';

export default () => (
  <Button type="primary" onClick={() => alert('Button clicked!')}>
    Click Me
  </Button>
);
```

## API

### ButtonProps

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 按钮类型 | `'primary' \| 'default' \| 'danger'` | `'default'` |
| size | 按钮尺寸 | `'small' \| 'medium' \| 'large'` | `'medium'` |
| disabled | 是否禁用 | `boolean` | `false` |
| onClick | 点击事件回调 | `() => void` | - |
| children | 按钮内容 | `ReactNode` | - |
