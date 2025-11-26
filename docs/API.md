# API 文档

本文档包含所有组件的详细 API 说明。

## Button 按钮

按钮用于开始一个即时操作。

### 何时使用

- 标记了一个（或封装一组）操作命令，响应用户点击行为，触发相应的业务逻辑
- 在表单中作为提交按钮使用

### 代码演示

#### 基础用法

```tsx
import { Button } from 'test-wellhole'

<Button type="primary">Primary Button</Button>
<Button>Default Button</Button>
<Button type="danger">Danger Button</Button>
```

#### 不同尺寸

```tsx
<Button size="large">Large</Button>
<Button size="medium">Medium</Button>
<Button size="small">Small</Button>
```

#### 禁用状态

```tsx
<Button disabled>Disabled Button</Button>
<Button type="primary" disabled>Disabled Primary</Button>
```

### API

#### ButtonProps

| 属性 | 说明 | 类型 | 默认值 | 版本 |
|------|------|------|--------|------|
| type | 按钮类型 | `'primary' \| 'default' \| 'danger'` | `'default'` | - |
| size | 按钮尺寸 | `'small' \| 'medium' \| 'large'` | `'medium'` | - |
| disabled | 是否禁用 | `boolean` | `false` | - |
| onClick | 点击事件回调 | `() => void` | - | - |
| children | 按钮内容 | `ReactNode` | - | - |

### 样式变量

可以通过 Less 变量自定义按钮样式：

```less
@primary-color: #1890ff;      // 主按钮颜色
@error-color: #ff4d4f;        // 危险按钮颜色
@border-radius-base: 4px;     // 按钮圆角
@spacing-sm: 8px;             // 小尺寸内边距
@spacing-md: 16px;            // 中等尺寸内边距
@spacing-lg: 24px;            // 大尺寸内边距
```

---

## 更多组件

更多组件正在开发中，敬请期待...

### 计划中的组件

- Input - 输入框
- Select - 选择器
- Modal - 对话框
- Table - 表格
- Form - 表单
- DatePicker - 日期选择器
- Upload - 上传
- Tabs - 标签页
- Menu - 导航菜单
- Pagination - 分页

---

## 通用说明

### 类型定义

所有组件都提供完整的 TypeScript 类型定义，可以直接导入使用：

```tsx
import type { ButtonProps } from 'test-wellhole'

const props: ButtonProps = {
  type: 'primary',
  size: 'medium',
  onClick: () => console.log('clicked')
}
```

### 样式导入

使用组件前需要导入样式文件：

```tsx
// 在应用入口文件中导入
import 'test-wellhole/style.css'
```

### 按需加载

组件库支持 ES Module，配合构建工具可以实现自动按需加载：

```tsx
// 只会打包 Button 组件
import { Button } from 'test-wellhole'
```

### 主题定制

详见 [主题定制指南](THEME.md)

---

## 版本说明

当前版本：v0.0.1

查看 [更新日志](../CHANGELOG.md) 了解版本变更详情。
